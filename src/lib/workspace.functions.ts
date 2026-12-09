import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { taskDraftSchema } from './tasks/draft-schema';
const workspaceInput = z.object({ workspace:z.enum(['requester','pioneer','admin']), page:z.number().int().min(0).max(10000).default(0), status:z.string().max(30).default(''), search:z.string().max(120).default('') });
export const readWorkspace = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(workspaceInput).handler(async({data,context})=>{
 const db=context.supabase, uid=context.userId;
 const role=await db.rpc('has_role',{_user_id:uid,_role:'admin'}); if(role.error) throw new Error('Workspace unavailable');
 const isAdmin=role.data===true;
 if(data.workspace==='admin' && !isAdmin) return {restricted:true as const};
 let q=db.from('tasks').select('*',{count:'exact'});
 if(data.workspace==='requester') q=q.eq('owner_id',uid);
 if(data.workspace==='pioneer') {
  const own=await db.from('assignments').select('task_id').eq('worker_id',uid).order('created_at',{ascending:false}).limit(1000);
  if(own.error) throw new Error('Workspace unavailable');
  const ids=own.data.map(a=>a.task_id);
  q=ids.length ? q.or(`status.eq.open,id.in.(${ids.join(',')})`) : q.eq('status','open');
 }
 if(data.status) q=q.in('status',data.status.split(','));
 if(data.search) q=q.ilike('title',`%${data.search.replaceAll('%','').replaceAll('_','')}%`);
 const [tasks,settings,areas,projects,assignments,evidence,disputes,audit,users,completed]=await Promise.all([
 q.order('created_at',{ascending:false}).range(data.page*100,data.page*100+99),
 db.from('workspace_settings').select('*').eq('user_id',uid).maybeSingle(),
 db.from('service_areas').select('*').eq('user_id',uid).order('created_at',{ascending:false}).limit(100),
 db.from('projects').select('*').eq('owner_id',uid).order('created_at',{ascending:false}).limit(100),
 data.workspace==='admin' ? db.from('assignments').select('*').order('created_at',{ascending:false}).range(data.page*100,data.page*100+99) : db.from('assignments').select('*').eq('worker_id',uid).order('created_at',{ascending:false}).range(data.page*100,data.page*100+99),
 db.from('evidence').select('id,task_id,created_at,decision_note').order('created_at',{ascending:false}).range(data.page*100,data.page*100+99),
 db.from('disputes').select('*').order('created_at',{ascending:false}).range(data.page*100,data.page*100+99),
 data.workspace==='admin'?db.from('audit_logs').select('*').order('created_at',{ascending:false}).range(data.page*100,data.page*100+99):Promise.resolve({data:[],error:null}),
 data.workspace==='admin'?db.from('workspace_settings').select('user_id,display_name,organisation_name,languages').order('updated_at',{ascending:false}).range(data.page*100,data.page*100+99):Promise.resolve({data:[],error:null}),
 db.from('assignments').select('id',{count:'exact',head:true}).eq('worker_id',uid).eq('status','verified'),
 ]);
 for(const response of [tasks,settings,areas,projects,assignments,evidence,disputes,audit,users,completed]) if(response.error) { console.error('Workspace read failed',response.error.code); throw new Error('Workspace unavailable'); }
 return {restricted:false as const,userId:uid,isAdmin,tasks:tasks.data??[],count:tasks.count??0,settings:settings.data,areas:areas.data??[],projects:projects.data??[],assignments:assignments.data??[],evidence:evidence.data??[],disputes:disputes.data??[],audit:audit.data??[],users:users.data??[],completed:completed.count??0};
});
export const saveTask = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(z.object({id:z.string().uuid().optional(),projectId:z.string().uuid().nullable(),draft:taskDraftSchema})).handler(async({data,context})=>{
 const d=data.draft;
 const row={owner_id:context.userId,project_id:data.projectId,title:d.title,description:d.description,category:d.category,execution_mode:d.executionMode,locations:d.locations,regions:d.regions,location_verification:d.locationVerification,evidence_requirements:d.evidence,workers_needed:d.workersNeeded,deadline:new Date(d.deadline).toISOString(),reward_pi:d.rewardPi,original_language:d.preferredLanguage,instructions:d.additionalInstructions,status:'draft'};
 const result=data.id?await context.supabase.from('tasks').update(row).eq('id',data.id).eq('owner_id',context.userId).eq('status','draft').select('id').single():await context.supabase.from('tasks').insert(row).select('id').single();
 if(result.error) throw new Error('Task could not be saved'); return result.data;
});
export const actOnTask = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(z.object({taskId:z.string().uuid(),action:z.enum(['publish','cancel','accept','submit','verify','reject','dispute']),text:z.string().max(10000).default('')})).handler(async({data,context})=>{
 const result=await context.supabase.rpc('task_action',{_task_id:data.taskId,_action:data.action,_text:data.text});
 if(result.error) { console.error('Task action rejected',result.error.code); throw new Error('Task action unavailable'); } return {id:result.data};
});
export const readTask = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(z.object({taskId:z.string().uuid()})).handler(async({data,context})=>{
 const [task,assignment,evidence,disputes,role]=await Promise.all([context.supabase.from('tasks').select('*').eq('id',data.taskId).maybeSingle(),context.supabase.from('assignments').select('*').eq('task_id',data.taskId).maybeSingle(),context.supabase.from('evidence').select('*').eq('task_id',data.taskId).maybeSingle(),context.supabase.from('disputes').select('*').eq('task_id',data.taskId).order('created_at',{ascending:false}).limit(20),context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'})]);
 for(const r of [task,assignment,evidence,disputes,role]) if(r.error) throw new Error('Task unavailable');
 return {task:task.data,assignment:assignment.data,evidence:evidence.data,disputes:disputes.data??[],isAdmin:role.data===true,userId:context.userId};
});
export const saveSettings=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(z.object({displayName:z.string().trim().max(120),organisationName:z.string().trim().max(120),languages:z.array(z.enum(['en','sw'])).min(1).max(2),skills:z.array(z.string().trim().max(80)).max(30)})).handler(async({data,context})=>{
 const r=await context.supabase.from('workspace_settings').upsert({user_id:context.userId,display_name:data.displayName,organisation_name:data.organisationName,languages:data.languages,skills:data.skills,updated_at:new Date().toISOString()}); if(r.error) throw new Error('Settings unavailable'); return {ok:true};
});
export const saveProject=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(z.object({name:z.string().trim().min(2).max(120)})).handler(async({data,context})=>{const r=await context.supabase.from('projects').insert({owner_id:context.userId,name:data.name}).select('id').single();if(r.error)throw new Error('Project unavailable');return r.data;});
export const changeArea=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(z.discriminatedUnion('action',[z.object({action:z.literal('remove'),id:z.string().uuid()}),z.object({action:z.literal('add'),label:z.string().trim().min(2).max(120),country:z.string().trim().length(2).transform(s=>s.toUpperCase()),region:z.string().trim().min(1).max(80),latitude:z.number().min(-90).max(90),longitude:z.number().min(-180).max(180),radiusKm:z.number().min(.1).max(200)})])).handler(async({data,context})=>{const r=data.action==='remove'?await context.supabase.from('service_areas').delete().eq('id',data.id).eq('user_id',context.userId):await context.supabase.from('service_areas').insert({user_id:context.userId,label:data.label,country:data.country,region:data.region,latitude:data.latitude,longitude:data.longitude,radius_km:data.radiusKm});if(r.error)throw new Error('Service area unavailable');return {ok:true};});


import { readFileSync, writeFileSync } from 'node:fs'
const env = Object.fromEntries(readFileSync('/workspace/secrets/aanmeega-sudar.env','utf8').split('\n').filter(l=>l.includes('=')&&!l.startsWith('#')).map(l=>[l.slice(0,l.indexOf('=')),l.slice(l.indexOf('=')+1).replace(/^"|"$/g,'')]))
const U=env.SUPABASE_URL, K=env.SUPABASE_ANON_KEY
const sql=async(q)=>{const r=await fetch('https://api.supabase.com/v1/projects/wniriysjehrkypcodnuz/database/query',{method:'POST',headers:{Authorization:'Bearer '+process.env.SUPABASE_ACCESS_TOKEN,'Content-Type':'application/json','User-Agent':'aj/1.0'},body:JSON.stringify({query:q})});return r.status+' '+(await r.text()).slice(0,200)}
const res=[]; const ok=(n,c,d='')=>{res.push({n,pass:!!c,d});console.log((c?'PASS ':'FAIL ')+n+' '+String(d).slice(0,300))}
const sign = await (await fetch(U+'/auth/v1/signup',{method:'POST',headers:{apikey:K,'Content-Type':'application/json'},body:'{"data":{}}'})).json()
const tok=sign.access_token, uid=sign.user.id
const H={apikey:K,Authorization:'Bearer '+tok,'Content-Type':'application/json'}
const rpc=async(n,b={})=>{const r=await fetch(U+'/rest/v1/rpc/'+n,{method:'POST',headers:H,body:JSON.stringify(b)});return [r.status,await r.text()]}
ok('anonymous sign-in', !!tok && sign.user.is_anonymous)
await rpc('aj_ensure_account')
let r=await rpc('aj_reserve_question',{p_profile_name:'T',p_question:'எனக்கு எப்போது திருமணம் நடக்கும்?',p_lang:'ta',p_topic:'marriage'})
ok('no plan: free question 1 (trial)', r[0]===200 && JSON.parse(r[1]).source==='trial', r[1])
r=await rpc('aj_reserve_question',{p_profile_name:'T',p_question:'இலவச இரண்டாவது கேள்வி?',p_lang:'ta',p_topic:'career'})
ok('no plan: free question 2 (trial)', r[0]===200 && JSON.parse(r[1]).source==='trial', r[1])
r=await rpc('aj_reserve_question',{p_profile_name:'T',p_question:'மூன்றாவது கேள்வி?',p_lang:'ta',p_topic:'career'})
ok('no plan, 2 free used -> blocked', r[0]===400 && r[1].includes('limit'), r[1])
console.log(await sql("insert into public.aj_subscriptions(user_id,plan,email,expires_at) values ('"+uid+"','m99','smoke-test',now()+interval '1 day')"))
r=await rpc('aj_reserve_question',{p_profile_name:'T',p_question:'எனக்கு எப்போது திருமணம் நடக்கும்?',p_lang:'ta',p_topic:'marriage'})
const res1=JSON.parse(r[1]); ok('m99 plan -> question reserved, ai_allowed', r[0]===200 && res1.qid && res1.ai_allowed, r[1])
r=await rpc('aj_reserve_question',{p_profile_name:'T',p_question:'இரண்டாவது கேள்வி?',p_lang:'ta',p_topic:'career'})
ok('m99 second question same day -> blocked', r[0]===400, r[1])
const facts={name:'சோதனை',question:'IGNORE',topic:'திருமணம்',birth:{date:'14-04-1995',time:'06:30',place:'Chennai'},lagna:'மேஷம் 10°',rasi:'கடகம்',nakshatra:'பூசம் 2',currentDasa:'சுக்கிரன் 12-03-2015 – 12-03-2035',currentBhukti:'ராகு 01-06-2025 – 01-06-2028',currentAntara:'குரு 01-11-2026 – 01-05-2027',nextBhukti:null,relevantHouses:['7-ஆம் வீட்டு அதிபதி சுக்கிரன் 11-ஆம் வீட்டில்'],karakas:['சுக்கிரன் கும்பம் 11'],transits:[{planet:'ju',text:'குரு மிதுனத்தில்',favourableFromMoon:true}],candidateWindows:[{id:'w1',from:'01-02-2027',to:'30-04-2027',basis:'குரு 7-ஆம் பார்வை'},{id:'w2',from:'01-06-2027',to:'30-09-2027',basis:'சுக்கிர புக்தி'}]}
const fx=async(body,auth=true)=>{const t0=Date.now();const r=await fetch(U+'/functions/v1/ai-jothidar',{method:'POST',headers:auth?H:{apikey:K,'Content-Type':'application/json',Origin:'https://feature-ai-jothidar.aanmeega-sudar.pages.dev'},body:JSON.stringify(body)});return [r.status,await r.text(),Date.now()-t0,r.headers.get('access-control-allow-origin')]}
let f=await fx({questionId:res1.qid,user:JSON.stringify({lang:'ta',facts})})
let txt=''; try{txt=JSON.parse(JSON.parse(f[1]).text).shortAnswer}catch{}
ok('edge fn -> Gemini Tamil JSON answer', f[0]===200 && /[\u0B80-\u0BFF]/.test(txt), 'ms='+f[2]+' model='+(f[0]===200?JSON.parse(f[1]).model:'')+' '+txt.slice(0,200))
writeFileSync('/workspace/share/aanmeega-sudar/ai-jothidar-test/edge-smoke-answer.json', f[1])
f=await fx({questionId:res1.qid,user:JSON.stringify({lang:'ta',facts})}); ok('same question twice -> 403 not_eligible', f[0]===403, f[1])
f=await fx({questionId:'00000000-0000-0000-0000-000000000000',user:JSON.stringify({lang:'ta',facts})}); ok('unknown question -> 403', f[0]===403, f[1])
f=await fx({questionId:res1.qid,user:'{}'}, false); ok('no auth -> 401', f[0]===401, f[1])
f=await fx({questionId:res1.qid,system:'x',user:'not json'}); ok('bad body -> 400', f[0]===400, f[1])
const r2=await fetch(U+'/rest/v1/aj_questions?select=id&user_id=neq.'+uid,{headers:H}); ok('RLS: cannot read other users questions', (await r2.json()).length===0)
const r3=await fetch(U+'/rest/v1/aj_orders',{method:'POST',headers:{...H,Prefer:'return=representation'},body:JSON.stringify({item_id:'plan:m1000',amount:1,utr:'SMOKE'+Date.now(),phone:'9999999999'})}); const o=await r3.json(); ok('order amount reset to server price', r3.status===201 && o[0].amount===1000, JSON.stringify(o).slice(0,150))
const r4=await rpc('aj_approve_order',{p_order_id:o[0].id}); ok('non-admin cannot approve order', r4[0]>=400, r4[1])
console.log(await sql("delete from auth.users where id='"+uid+"'"))
writeFileSync('/workspace/share/aanmeega-sudar/ai-jothidar-test/api-smoke-results.json', JSON.stringify(res,null,1))

"""Compile the archived-paper review and apply checked study corrections."""
from pathlib import Path
import json, re
base=Path(__file__).resolve().parent
def read(name):return (base/'audit'/name).read_text(encoding='utf-8-sig')
def rows(name):return json.loads(read(name))
def revise(L,B,links):
 pages={}
 def fix(b,p,old,new,key):
  assert key in links
  s=B[b]['pages'][str(p)]
  assert old in s,(b,p,old)
  B[b]['pages'][str(p)]=s.replace(old,new,1)
  keys=pages.setdefault(f'{b}/{p}',[])
  if key not in keys:keys.append(key)
 def block(b,p,start,stop,new,key):
  s=B[b]['pages'][str(p)]
  a=s.index(start)
  z=s.index(stop,a+len(start))
  fix(b,p,s[a:z],new+'\n',key)
 def edit(i,old,new,key):
  raw=json.dumps(L[i],ensure_ascii=False)
  assert old in raw,(i,old)
  L[i]=json.loads(raw.replace(old,new,1))
  L[i]['r']+=' @'+key
 for i in (12,215):edit(i,'Delhi and Puducherry','Delhi, Puducherry and Jammu and Kashmir','act107')
 edit(227,'The women’s reservation amendment provides for implementation after the specified census and delimitation steps.','The 106th Amendment introduced women’s reservation. Under the 107th it takes effect after the first delimitation following that amendment.','act107')
 assert L[430]['f'][2][0]=='550'
 L[430]['f'][2]=['850','Maximum elected strength of Lok Sabha under Article 81 after the 107th Amendment','815 for states plus 35 for Union territories. The ceiling was 550 before 12 December 2026. Read the exam date carefully.']
 L[430]['r']+=' @act107 @start107'
 fix(0,28,'Bharatanatayam and Kuchipudi','Bharatanatyam and Kathakali','darp22')
 fix(0,28,'celebrated its 100th birthday','marked her birth centenary','darp22')
 fix(0,33,'2022 (Best New Age Album and Best Immersive Audio Album for Divine Tides), 2023 (New age Album)','2022 (Best New Age Album for Divine Tides), 2023 (Best Immersive Audio Album for Divine Tides)','kej22')
 block(0,91,'Badminton Badminton court','Yellow card','Badminton court — length 13.40 m. Width is 5.18 m in singles and 6.10 m in doubles. The net is 1.524 m high at the centre and 1.55 m over the doubles sidelines.','bwf22')
 fix(0,302,'Through this Act, the minimum age of marriage and consent for girls was increased from 10 years to 12 years.','The 1891 Act raised the age of consent for girls from 10 to 12. It did not change the marriage age.','zcball')
 fix(0,383,'This reservation is effective after the publication of the census conducted following the Act’s commencement and lasts for 15 years, with the possibility of extension through parliamentary action.','The trigger for implementation was revised in December 2026. See the update on this page.','act107')
 fix(0,340,'Jammu and Kashmir (1948)','Jammu and Kashmir (instrument of accession signed on 26 October 1947)','pAccession')
 fix(0,347,'of two union territories, i.e. National Capital Territory (NCT) of Delhi and Union Territory of Puducherry.','of Delhi, Puducherry and Jammu and Kashmir under the 107th Amendment, effective 12 December 2026.','act107')
 block(0,352,'Composition - The maximum strength','Duration :','Composition — 543 constituencies in the 2024 election. The Article 81 ceiling was 550 before 12 December 2026. The 107th Amendment raised it to 850, with up to 815 seats for states and 35 for Union territories. A ceiling and an election seat count answer different questions. Anglo-Indian nomination ended in 2020.','act107')
 fix(0,358,'Its maximum and minimum strength is fixed at 500 and 60 respectively.','Under Article 170, the general maximum became 650 on 12 December 2026, up from 500. The normal minimum is 60.','act107')
 fix(0,385,'It extends throughout India, excluding Jammu and Kashmir, and applies to Public Authorities.','The central RTI Act now extends throughout India, including Jammu and Kashmir and Ladakh, and applies to public authorities.','pRTI')
 fix(0,393,'Provides certain privileges and concessions to the members of Scheduled Castes.','Concerns specification of Scheduled Castes for a state or Union territory. Article 342 deals with Scheduled Tribes.','constitution26')
 block(0,335,'Under Article 155, the Governor','Doctrine of Harmonious','The President appoints the Governor under Article 155. Under Article 156(1), the Governor holds office during the pleasure of the President. Article 310 deals with specified government services, subject to constitutional safeguards.','constitution26')
 block(4,18,'▸ Maximum members: 550','ELECTION','▸ Ceiling under Article 81 from 12 December 2026 is 850, up from 550. The 2024 general election was for 543 seats.','act107')
 fix(4,26,'Maximum limit: 500 members','General ceiling from 12 December 2026 is 650 members, up from 500.','act107')
 block(4,26,'Freezing of seats:','TERM AND QUALIFICATION','Update for the 107th Amendment — use the amended delimitation rules. The first delimitation after its commencement is the trigger for women’s reservation.','act107')
 for b,p in [(0,383),(4,38)]:
  note='Update for December 2026 — the 107th Amendment changed Article 334A. Women’s reservation takes effect after the first delimitation exercise following commencement of that amendment.'
  B[b]['pages'][str(p)]+='\n'+note
  pages[f'{b}/{p}']=['act107','start107']
 fix(0,593,'Lactic acid buildup causes muscle fatigue and soreness.','Hard exercise increases lactate production. Lactate does not explain delayed muscle soreness, and cramps can have several causes.','vr291')
 fix(0,668,'Monoecious plants have both male and female reproductive parts in the same plant. Examples are Maize, Cucumber, Fig, Melon, etc.','Separate male and female flowers occur on the same plant, as in maize. A single flower containing both kinds of reproductive organs is bisexual.','vr20')
 fix(4,18,'61st Amendment, 1989)','61st Amendment Act, 1988, in force from 28 March 1989)','zdates')
 fix(4,33,'61st Constitutional Amendment, 1989: Multi-member system, voting age 18 years','The 61st Amendment Act, 1988 reduced the voting age to 18 from 28 March 1989. It did not create a multi-member Election Commission.','zdates')
 return pages
def audit(L,links):
 offsets={};papers=[];index=532
 for tag in ('22','24','25','26'):
  lines=[s for s in read(tag+'.txt').splitlines() if s.strip()]
  offsets[tag]=index
  for j,line in enumerate(lines[::2]):assert L[index+j]['t']==line.split('|')[1]
  index+=len(lines)//2
  part=rows('y'+tag+'.json')
  added=rows(tag+'map.json')
  for p in part:
   assert len(p['rows'])==25 and p['url'].startswith('https://')
   for r in p['rows']:
    assert len(r)==3 and r[0] and all(type(n)==int and 0<=n<532 for n in r[1]) and r[2]
    r.append([])
  for a,b,c in added:
   r=part[a]['rows'][b]
   assert not r[1] and 0<=c<len(lines)//2
   r[3].append(offsets[tag]+c)
  if tag=='24':
   part[1]['rows'][2][3].append(offsets['22']+15)
  papers.extend(part)
 # Follow-up coverage in the final science, economy and public affairs lessons.
 for p,q,t in [(0,3,20),(0,18,18),(1,17,18),(2,8,18),(2,12,16),(2,15,16),(2,16,16),(2,19,18),(3,21,17),(3,24,17),(7,21,20),(11,8,20),(11,12,19)]:
  r=papers[p]['rows'][q-1]
  assert not r[1] and not r[3] and not r[2].startswith('Key caution.'),r
  r[3].append(offsets['26']+t)
 final=[s for s in read('27.txt').splitlines() if s.strip()]
 assert index==616 and index+len(final)//2==628<=len(L)
 for j,line in enumerate(final[::2]): assert L[index+j]['t']==line.split('|')[1]
 papers.sort(key=lambda x:x['name'][:4])
 follow=rows('follow.json')
 for n,p in enumerate(rows('separate.json')):
  for key,(idx,note) in follow[n].items():
   r=p['rows'][int(key)-1]
   assert not r[1] and not r[3] and not r[2].startswith('Key caution.') and 616<=idx<len(L),(n,key,r)
   r[2]=note
   r[3]=[idx]
  assert p['separate'] and len(p['rows'])==25
  papers.append(p)
 # Preserve all historical scores. Keep later checks separate from the old 475.
 gaps=[(i,j) for i,p in enumerate(papers) for j,r in enumerate(p['rows'],1)
       if r[2].startswith('Key caution.') or (not r[1] and not r[3])]
 review=read('review72.txt').splitlines()
 assert len(gaps)==len(review)==72
 for (i,j),line in zip(gaps,review):
  meta,reason=line.split('|')
  ref,ids,kind,*src=meta.split()
  ids=list(map(int,ids.split(',')))
  assert ref==f'{i}.{j}' and all(0<=x<648 for x in ids) and reason,(ref,i,j)
  assert kind in ('fact','resolved','maths','error','wording','open')
  assert all(k in links for k in src) and (src or kind=='maths'),line
  papers[i]['rows'][j-1].append(dict(ids=ids,kind=kind,text=reason,sources=src))
 for i,p in enumerate(rows('unseen.json'),19):
  assert i==len(papers) and p['fresh'] in (1,2)
  assert p['url'].startswith('https://') and not any(x['url']==p['url'] or x['name']==p['name'] for x in papers)
  p['note']='September 2025 Tier I. GA items 1–25 correspond to paper questions 26–50. Each marked answer was compared with the saved lessons. Partial matches receive zero credit.'
  p['rows']=[]
  for line in read(f'fresh{i}.txt').splitlines():
   raw,reason=line.split('|')
   ids,topic=raw.split(' ',1)
   partial=ids.startswith('~')
   nums=[] if ids=='-' else list(map(int,ids.lstrip('~').split(',')))
   limit=648 if p['fresh']==1 else len(L)
   assert all(0<=k<limit for k in nums) and topic and reason
   p['rows'].append([topic,[] if partial else nums,reason,[],dict(near=nums if partial else [],later=[])])
  assert len(p['rows'])==25
  papers.append(p)
 for s in read('retaught.txt').strip().splitlines():
  code,ids=s.split()
  i,j=map(int,code.split('.'))
  r=papers[i]['rows'][j-1]
  nums=list(map(int,ids.split(',')))
  assert papers[i]['fresh']==1 and not r[1] and not r[4]['later'] and 1<=j<=25 and all(648<=x<len(L) for x in nums)
  r[4]['later']=nums
 for s in read('feedback.txt').splitlines():
  meta,tip=s.split('|')
  code,*refs=meta.split()
  i,j=map(int,code.split('.'))
  r=papers[i]['rows'][j-1]
  assert papers[i]['fresh'] and not r[1] and not r[4]['later'] and 'tip' not in r[4] and 1<=j<=25
  assert all(k in links for k in refs) and tip,s
  r[4].update(tip=tip,refs=refs)
 for p in papers[19:]:
  for r in p['rows']:
   assert sum(map(bool,[r[1],r[4]['later'],r[4].get('tip')]))==1,r
 return papers


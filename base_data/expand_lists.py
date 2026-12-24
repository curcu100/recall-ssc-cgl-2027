from pathlib import Path
import re
base=Path(__file__).resolve().parent
def extend(lessons,guide,books,links):
 assert len(lessons)==408
 for file in sorted((base/'lists').glob('*.txt'))+sorted((base/'audit').glob('??.txt')):
  lines=[s.strip() for s in file.read_text(encoding='utf-8-sig').splitlines() if s.strip()]
  assert len(lines)%2==0,file
  for h,body in zip(lines[::2],lines[1::2]):
   meta,title,intro,hint,q=h.split('|')
   anchor,mapping,refs=meta.split(' ',2)
   a=int(anchor)
   assert 0<=a<166 and len(hint)>16 and q.endswith('?'),title
   assert not any(x['t']==title for x in lessons),title
   for ref in refs.split():
    if ref.startswith('@'):assert ref[1:] in links,ref
    else:
     b,r=ref.split(':')
     assert all(n in books[int(b)]['pages'] for n in r.split('-')),ref
   facts=[]
   for s in body.split('|'):
    a1,c=s.split('=',1)
    clue,_,why=c.partition('~')
    assert a1.strip()==a1 and len(clue)>2 and not any(t[0].casefold()==a1.casefold() or t[1].casefold()==clue.casefold() for t in facts),s
    facts.append([a1,clue,why])
   assert 4<=len(facts)<=16,title
   for ref in mapping.split(','):
    p,j=map(int,ref.split('.'))
    group=guide[p-1][2][j-1][1]
    assert len(lessons) not in group and p>0 and j>0,ref
    group.append(len(lessons))
   lessons.append(dict(s=lessons[a]['s'],g=lessons[a]['g'],after=a,t=title,intro=intro,hint=hint,r=refs,q=q,f=facts))
  print(file.stem,len(lines)//2)
 for file in sorted((base/'memory').glob('*.txt')):
  for line in file.read_text(encoding='utf-8-sig').splitlines():
   if not line.strip():continue
   n,hint=line.split('|')
   l=lessons[int(n)]
   assert 'hint' not in l and len(hint)>10,n
   l['hint']=hint
 assert all(l.get('hint') for l in lessons),'Missing a memory cue'
 print('Memory cues',sum(bool(l.get('hint')) for l in lessons))

import asyncio, json, os, sys, edge_tts
VOICE='zh-CN-XiaoxiaoNeural'; RATE='-15%'
T=json.load(open('texts.json')); os.makedirs('raw',exist_ok=True)
override=json.load(open('override.json')) if os.path.exists('override.json') else {}
sem=asyncio.Semaphore(4)
async def one(o):
    path='raw/'+o['file']
    if os.path.exists(path) and os.path.getsize(path)>1500 and not o.get('force'): return
    src=override.get(o['text'],o['text'])
    async with sem:
        for a in range(6):
            try:
                await edge_tts.Communicate(src,VOICE,rate=RATE).save(path)
                if os.path.getsize(path)>1500: return
            except Exception as e:
                await asyncio.sleep(2+a*2)
        print('FAIL',o['text'])
async def main():
    await asyncio.gather(*[one(o) for o in T])
asyncio.run(main())

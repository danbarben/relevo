# Voz neuronal gratuita (edge-tts). Envia las frases de src/spot/copy.json al servicio de voz de Microsoft.
# Uso: tts-edge.py <voz> <carpeta> [--rate=-4%] [--sample]
import asyncio, json, sys
from pathlib import Path
import edge_tts

root = Path(__file__).resolve().parent.parent
voice, out = sys.argv[1], Path(sys.argv[2])
rate = next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--rate=")), "-4%")
pitch = next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--pitch=")), "+0Hz")
copy = next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--copy=")), "src/spot/copy.json")
lines = json.loads((root / copy).read_text(encoding="utf-8"))["voice"]
out.mkdir(parents=True, exist_ok=True)


async def say(text, path):
    # el servicio a veces no devuelve audio: se reintenta con pausa
    for attempt in range(6):
        try:
            return await edge_tts.Communicate(text, voice, rate=rate, pitch=pitch).save(str(path))
        except edge_tts.exceptions.NoAudioReceived:
            await asyncio.sleep(2 + attempt * 2)
    raise RuntimeError(f"sin audio: {text[:40]}")


async def main():
    if "--sample" in sys.argv:
        text = " ".join(l["text"] for l in lines if l["id"] in ("reveal", "calendar", "life"))
        await say(text, out / f"muestra-{voice.split('-')[-1].replace('Neural', '')}.mp3")
    else:
        for l in lines:
            await say(l["text"], out / f"vo-{l['id']}.mp3")
    print(voice, "listo")


asyncio.run(main())

# Kingsland picture/sound timeline. DUR is measured voice.wav duration;
# beats anchored to words.json / sentences.json.
import json, os, wave
FPS = 30
_HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(_HERE)
VOICE = os.path.join(ROOT, "voice", "voice.wav")
def _voice_dur():
    with wave.open(VOICE, "rb") as w:
        return w.getnframes() / w.getframerate()
DUR = _voice_dur()                       # 67.217 s (measured)
TOTAL = int(round(DUR * FPS))            # 2017
fr = lambda f: f / FPS
WORDS = json.load(open(os.path.join(ROOT, "voice", "words.json"), encoding="utf-8"))
def word_start(word, occurrence=0):
    hits = [w for w in WORDS if w["word"] == word]
    return float(hits[occurrence]["start"])
def word_end(word, occurrence=0):
    hits = [w for w in WORDS if w["word"] == word]
    return float(hits[occurrence]["end"])
# sentence starts (exact, sentences.json)
SENT = {0:0.0,1:4.404,2:8.95,3:15.161,4:19.908,5:24.398,6:26.88,7:31.8,8:35.573,9:38.858,10:41.139,11:45.228,12:50.09,13:55.268,14:62.539,15:64.419}
HOOK_END = SENT[2]; SETTING_END = SENT[4]
HOOP = SENT[3]; SLIP = 25.197            # "fire" word
BURST_SENT = SENT[8]; BURST = 37.464     # "explosion" word
NOWARN = SENT[6]; BLAST = 37.464; WALL = SENT[10]; GALLONS = SENT[11]
WAVE = SENT[7]; TEA = SENT[6]; WAKE = SENT[9]; SNAP = 37.464
DIED2 = SENT[13]; LUCKILY = SENT[9]; UNLUCKY = SENT[10]
VAT = SENT[12]; HOOPS = SENT[12]; STRAIN = SENT[12]
BALLOON = SENT[12]; POP = 50.757 + 1.2   # match chain pops
AFTER = SENT[13]; CENTURY = SENT[13]; THEATRE = SENT[14]; STILL = SENT[15]
END = DUR
QUAKE = BURST_SENT; DROPOUT_START = QUAKE; RETURN = LUCKILY
CRASH = SNAP; BOWL_ANALOGY = BALLOON; LAKE = THEATRE
SECTIONS = [
    ("hook", 0.0, HOOK_END), ("setting", HOOK_END, SETTING_END),
    ("action", SETTING_END, QUAKE), ("dropout", QUAKE, RETURN),
    ("return", RETURN, BOWL_ANALOGY), ("bowl", BOWL_ANALOGY, AFTER),
    ("consequence", AFTER, LAKE), ("callback", LAKE, DUR),
]
def words(path):
    return json.load(open(path, encoding="utf-8"))

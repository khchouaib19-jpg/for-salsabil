"""Original music-box lullaby written for this letter. python3 src/letter/make_music.py out.wav"""
import sys, wave, numpy as np
SR, BEAT = 32000, 60 / 66
f = lambda m: 440 * 2 ** ((m - 69) / 12)
# 16 bars of 3/4 in F major: (root, chord tones) and a melody in (beat length, midi)
CH = [(41,(57,60,65)),(48,(55,60,64)),(50,(57,62,65)),(46,(58,62,65)),(41,(57,60,65)),(43,(55,58,62)),(48,(55,60,64)),(48,(58,60,64)),
      (46,(58,62,65)),(48,(55,60,64)),(45,(57,60,64)),(50,(57,62,65)),(43,(55,58,62)),(48,(58,60,64)),(41,(57,60,65)),(41,(57,60,65))]
ME = [[(2,81),(1,79)],[(1.5,76),(.5,77),(1,79)],[(2,77),(1,74)],[(3,70)],[(1,72),(1,77),(1,81)],[(2,82),(1,79)],[(2.5,76),(.5,74)],[(3,72)],
      [(1,74),(1,77),(1,82)],[(2,84),(1,79)],[(1.5,81),(.5,79),(1,76)],[(3,77)],[(1,74),(1,79),(1,77)],[(1.5,76),(.5,74),(1,72)],[(3,77)],[(3,None)]]
N = int(len(CH) * 3 * BEAT * SR); mix = np.zeros((N, 2))
def note(t, m, vol, dec, pan, parts):
    n = int(dec * 3.2 * SR); x = np.arange(n) / SR
    s = sum(a * np.sin(2 * np.pi * f(m) * k * x) * np.exp(-x * d / dec) for k, a, d in parts)
    s *= np.minimum(1, x / .006) * np.minimum(1, (n - np.arange(n)) / 800) * vol; i = (int(t * SR) + np.arange(n)) % N   # tails wrap: seamless loop
    np.add.at(mix[:, 0], i, s * (1 - pan)); np.add.at(mix[:, 1], i, s * pan)
BOX = [(1,1,1.2),(2,.28,2),(4,.16,4),(6.3,.05,9)]; SOFT = [(1,1,1),(2,.35,1.6),(3,.1,2.4)]
for b, ((root, tri), mel) in enumerate(zip(CH, ME)):
    t = b * 3 * BEAT; note(t, root, .30, 2.4, .5, SOFT)
    for k, m in enumerate((tri[0], tri[1], tri[2], tri[1], tri[2], tri[1])): note(t + k * BEAT / 2 + .008 * (k % 2), m, .10, 1.3, .62, SOFT)
    for d, m in mel:
        if m: note(t, m, .24, 1.5, .4, BOX)
        t += d * BEAT
wet = sum(g * np.roll(mix[:, ::-1] if i % 2 else mix, int(s * SR), 0) for i, (s, g) in enumerate(((.043,.22),(.091,.18),(.157,.14),(.263,.10),(.391,.06))))
mix += wet; mix *= .7 / np.abs(mix).max()
w = wave.open(sys.argv[1], 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype('<i2').tobytes())

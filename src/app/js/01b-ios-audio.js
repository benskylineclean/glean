/* ============ iPhone audio: sounds from the start, and one microphone prompt per visit ============
   1. iPhone treats Web Audio (all our synthesized sounds) as "ambient" audio, which the ring/silent switch mutes.
      Using the microphone switches the page to "play-and-record", which ignores the switch: that is why sounds
      only started working after a speaking question. We ask for "playback" up front, switch to "play-and-record"
      only while listening, then go back.
   2. Safari asks for the microphone each time a new speech recognizer starts, unless the page already holds a
      microphone grant. We ask once with getUserMedia (and release it right away); later recognizers reuse that grant. */
{
  const AS = navigator.audioSession;
  const setType = t => { try { if (AS && AS.type !== t) AS.type = t } catch (e) {} };
  setType('playback');
  // wake the sound engine on the first touch so the very first tap already makes a sound
  const wake = () => { setType('playback');
    removeEventListener('pointerdown', wake, true); removeEventListener('keydown', wake, true) };
  addEventListener('pointerdown', wake, true); addEventListener('keydown', wake, true);

  const SRC = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SRC && SRC.prototype && SRC.prototype.start) {
    const start0 = SRC.prototype.start;
    let micGrant = null, back = 0;
    const primeMic = () => {
      if (micGrant) return micGrant;
      const md = navigator.mediaDevices;
      micGrant = (md && md.getUserMedia ? md.getUserMedia({ audio: true }) : Promise.reject())
        .then(s => { try { s.getTracks().forEach(t => t.stop()) } catch (e) {} return true })
        .catch(() => { micGrant = null; return false });
      return micGrant;
    };
    // a stop or abort before the recognizer really started cancels the pending start
    for (const k of ['stop', 'abort']) { const f0 = SRC.prototype[k]; if (f0) SRC.prototype[k] = function () { this._iosStop = 1; return f0.apply(this, arguments) } }
    SRC.prototype.start = function () {
      this._iosStop = 0;
      clearTimeout(back); setType('play-and-record');
      if (!this._iosEnd) { this._iosEnd = 1; this.addEventListener('end', () => { clearTimeout(back); back = setTimeout(() => setType('playback'), 1500) }) }
      const self = this, args = arguments;
      if (micGrant === true) return start0.apply(self, args);
      // first time this visit: get one microphone grant, then start the recognizer
      primeMic().then(ok => { if (ok) micGrant = true; if (self._iosStop) { try { self.onend && self.onend() } catch (x) {} return } try { start0.apply(self, args) } catch (e) { try { self.onerror && self.onerror({ error: 'aborted' }); self.onend && self.onend() } catch (x) {} } });
    };
  }
}

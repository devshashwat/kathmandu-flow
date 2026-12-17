# Nepali street dialogue

The seven clips in `street/voices/` feature original game dialogue synthesized offline for Kathmandu Flow. The police line is fictional. The game plays the files locally without requesting a microphone or contacting a speech service.

| File         | Nepali script           | English meaning                     | Piper speaker |
| ------------ | ----------------------- | ----------------------------------- | ------------- |
| `1.mp3`      | नमस्ते दाइ, के छ खबर?      | Hi dai, how are things?             | 2             |
| `2.mp3`      | दिदी, दुई कप चिया है।     | Didi, two cups of tea, please.      | 5             |
| `3.mp3`      | ल, फेरि भेटौँला है।         | All right, see you again.           | 1             |
| `4.mp3`      | ओहो, आज त कति भीड!      | Wow, it’s crowded today!            | 13            |
| `5.mp3`      | तातो तातो मोमो छ है!     | Hot momos here!                     | 4             |
| `6.mp3`      | के छ साथी, कता हिँडेको?    | Hey friend, where are you headed?   | 16            |
| `police.mp3` | रोक्नुस्। मापसे जाँच गर्नुपर्छ। | Stop. We need to check for alcohol. | 3             |

## Credits and reuse

Kathmandu Flow makes these audio files available under [Creative Commons Attribution-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-sa/4.0/). When sharing or adapting the clips, retain attribution and a license link, identify any changes, and share adaptations under the same license.

- The Nepali training data comes from [Google’s multi-speaker Nepali TTS corpus, OpenSLR SLR43](https://www.openslr.org/43/), copyright 2016, 2017, 2018 Google LLC, licensed under CC BY-SA 4.0.
- The [Piper ne_NP-google-medium model card](https://huggingface.co/rhasspy/piper-voices/blob/614fc090ceb399b07c52e6c9e4c8cc6523a44b9f/ne/ne_NP/google/medium/MODEL_CARD) documents the training process and underlying Hi-Fi TTS base model. The game distributes only the rendered dialogue.
- On December 17, 2026, Piper TTS 1.9.2 synthesized the lines. FFmpeg 7.1.5 trimmed and faded the ends, filtered the voices, normalized loudness to approximately −20 LUFS and encoded 22,050 Hz mono MP3s at 56 kbps.

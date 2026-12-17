# Nepali game dialogue

Each order uses one row group below. A shopkeeper answers on the phone when the rider accepts an order and speaks in person at pickup. A different voice greets the rider at the gate. The officer speaks once on arrival after the fifth fall. These are fictional exchanges. The game plays local audio files and never needs a microphone or a speech service.

| File in `street/voices/` | Line                     | Meaning                                | Voice  |
| ------------------------ | ------------------------ | -------------------------------------- | ------ |
| `accept-1.mp3`           | तयार भयो है दाइ।          | It’s ready, dai.                       | Female |
| `pickup-1.mp3`           | ल दाइ, यो लिनुस् है।        | Here you go, dai.                      | Female |
| `delivery-1.mp3`         | धन्यवाद दाइ।              | Thanks, dai.                           | Male   |
| `accept-2.mp3`           | हजुर, लिन आउनुस् है।         | Sure, come pick it up.                 | Male   |
| `pickup-2.mp3`           | ल दाइ, बिस्तारै जानुस् है।    | Take it easy on the road, dai.         | Male   |
| `delivery-2.mp3`         | ल, धन्यवाद दाइ।           | All right, thanks, dai.                | Female |
| `accept-3.mp3`           | हजुर, अर्डर तयार भयो।      | Yes, the order’s ready.                | Female |
| `pickup-3.mp3`           | ल, यो हजुरको अर्डर।        | Here’s your order.                     | Female |
| `delivery-3.mp3`         | ए, आइपुग्नुभयो? धन्यवाद है।   | Oh, you’re here? Thank you!            | Male   |
| `accept-4.mp3`           | दाइ, लिन आउनुस् है।         | Come pick it up, dai.                  | Male   |
| `pickup-4.mp3`           | ल दाइ, हजुरको अर्डर।       | Here’s your order, dai.                | Male   |
| `delivery-4.mp3`         | धेरै धन्यवाद है।             | Thanks so much.                        | Female |
| `check.mp3`              | मापसे जाँच हो, यता फुक्नुस् त। | It’s a breath test. Blow here, please. | Male   |

“Dai” means older brother and is also a friendly, respectful way to address a man.

## Production and attribution

Kathmandu Flow synthesized original dialogue offline with [Nepal Get Online’s ngo-nepali-tts-v1](https://huggingface.co/nepalgetonline/ngo-nepali-tts-v1/tree/132298821d48a5b49bcd762da1db0fa219311442), copyright 2026 Nepal Get Online Pvt. Ltd., using its built-in `nepal_female` and `nepal_male` voices. This Nepali fine-tune of [Qwen3-TTS](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-0.6B-Base) is licensed under [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0). See the model’s [upstream credits and training details](https://huggingface.co/nepalgetonline/ngo-nepali-tts-v1/blob/132298821d48a5b49bcd762da1db0fa219311442/NOTICE).

- The studio voices come from the filtered Nepali subset of [Rasa](https://huggingface.co/datasets/ai4bharat/Rasa), copyright AI4Bharat, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Varadhan, Sankar, Raju and Khapra (2024), _Rasa: Building Expressive Speech Synthesis Systems for Indian Languages in Low-resource Settings_, Interspeech.
- Additional Nepali training data comes from [Mozilla Common Voice 22.0](https://huggingface.co/datasets/fsicoli/common_voice_22_0), [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).
- We used qwen-tts 0.1.1 in CustomVoice mode with automatic language selection, temperature 0.7 and top-p 0.9. FFmpeg trimmed and faded each clip, filtered the phone and in-person lines separately, adjusted loudness and encoded 24 kHz mono MP3s at 80 kbps. The game distributes only the rendered clips.

Kathmandu Flow releases these audio files under [Creative Commons Attribution-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-sa/4.0/). Retain attribution and the license link, identify changes and share adaptations under the same license.

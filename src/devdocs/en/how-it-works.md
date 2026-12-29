## Which time changed?

“食飯時間由六點改到七點呀。” Dinner has moved from six to seven.

In [the dinner experiment](https://outsmartchad.com/writing/2026-12-15-opendeaf/#dinner-reading), our early text model marked **六點** (six) as the previous time, **改到** (moved to) as the action and **七點** (seven) as the time. It got these three labels right. It had also seen this exact sentence pattern 30 times in training.

The experiment ended at those labels. Here’s what a developer building a signing app would need to check next.

## Read the draft

For a voice note, first [check the transcript](https://docs.opendeaf.ai/speech-captions/) against the recording. One missing “唔” can reverse the meaning. For a typed message, keep the original text.

The [text planner](https://docs.opendeaf.ai/text-to-sign/) returns JSON. It can match a saved phrase or suggest **glosses**, short labels for signs. In this example, check that the draft keeps dinner at seven. The [document planner](https://docs.opendeaf.ai/documents/) also checks numbers and can flag conflicting amounts.

## From a plan to a handshape

The motion service takes a separate request. With the [model weights](https://docs.opendeaf.ai/models/) installed, a generator proposes movement and a decoder turns it into poses. The bridge streams [OD3M packets](https://docs.opendeaf.ai/streaming/) at 30 frames per second. Each frame carries rotations for 55 bones and 52 facial expression weights.

Your app maps the frames onto a [VRM avatar](https://docs.opendeaf.ai/avatar/) you supply. Pause at the number. Can you see the fingers clearly? Can you tell which time changed? Those are different tests.

## Try it without model weights

[Run the planner](https://docs.opendeaf.ai/quickstart/) or compare recorded responses in the [API playground](https://docs.opendeaf.ai/playground/). For motion, replay the bridge’s diagnostic hand movement and check a chunk in the [packet inspector](https://docs.opendeaf.ai/inspector/).

These tests can show that the data arrived intact. [Understanding the message](https://docs.opendeaf.ai/evaluation/) is a separate question for Deaf viewers.

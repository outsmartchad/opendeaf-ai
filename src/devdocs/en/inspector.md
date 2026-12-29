## Read the result

Pick a single binary message from the motion WebSocket. The inspector checks the header, payload length, frame values and bone and face masks. It accepts chunks up to 16 MiB. The example contains two synthetic, stationary frames at 30 fps.

A valid chunk can still belong to the wrong stream or arrive out of order. Match the stream ID and metadata revision to the control message. The next contiguous chunk starts at the previous chunk’s exclusive end index.

## Troubleshoot an invalid chunk

Offsets count bytes from zero. A JSON control message, an HTML error page or a concatenated stream will fail validation. Save each binary message separately. An error inside a frame also includes its absolute frame index. A successful check only confirms the wire format.

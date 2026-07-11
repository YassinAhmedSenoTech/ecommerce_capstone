import { TextEncoder, TextDecoder } from 'util';
import { ReadableStream, WritableStream, TransformStream } from 'stream/web'; 
import { MessageChannel, MessagePort, BroadcastChannel } from 'worker_threads';

Object.assign(global, {
  TextEncoder,
  TextDecoder,
  ReadableStream,
  WritableStream, 
  TransformStream,
  MessageChannel,
  MessagePort,
  BroadcastChannel,
});

if (!global.fetch) {
  const { fetch, Request, Response, Headers } = require('undici');
  global.fetch = fetch;
  global.Request = Request;
  global.Response = Response;
  global.Headers = Headers;
}
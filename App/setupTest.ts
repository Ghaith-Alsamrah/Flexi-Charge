import "@testing-library/jest-dom";
import "@testing-library/jest-dom";

// dependency for fetch for the testing environment
import 'whatwg-fetch';
import { TextEncoder, TextDecoder } from "util";

if (typeof global.TextEncoder === "undefined") {
  // @ts-ignore
  global.TextEncoder = TextEncoder;
}

if (typeof global.TextDecoder === "undefined") {
  // @ts-ignore
  global.TextDecoder = TextDecoder as typeof global.TextDecoder;
}

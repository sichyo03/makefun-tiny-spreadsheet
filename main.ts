import{brotliDecompressSync as D}from'zlib';
import{mkdirSync as M,readdirSync as Q,readFileSync as K,writeFileSync as W}from'fs';
import{join as J}from'path';
Function('M','Q','K','W','J',D(K(new URL('./p.br',import.meta.url))))(M,Q,K,W,J);

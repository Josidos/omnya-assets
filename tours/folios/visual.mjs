// Keep only the original H.264 samples from the fixed, non-fragmented MP4s in this edition.
// The chunk table is re-based without transcoding. Unknown layouts fail closed.
import { strict as assert } from 'node:assert';

function atoms(buf, start = 0) {
  const result = [];
  for (let pos = start; pos < buf.length;) {
    const size = buf.readUInt32BE(pos);
    assert(size >= 8 && pos + size <= buf.length, 'Unsupported MP4 box');
    result.push(buf.subarray(pos, pos+size));
    pos += size;
  }
  return result;
}
const type = box => box.toString('ascii',4,8);
const child = (box, name) => atoms(box,8).find(a=>type(a)===name);
function atom(name, list) {
  const header = Buffer.alloc(8);
  header.writeUInt32BE(8 + list.reduce((n,b) => n + b.length, 0), 0);
  header.write(name,4,'ascii');
  return Buffer.concat([header,...list]);
}
export function pictureTrack(input) {
  const all=atoms(input), get=name=>all.find(a=>type(a)===name);
  const ftyp=get('ftyp'), moov=get('moov'), mdat=get('mdat');
  assert(ftyp && moov && mdat && !get('moof'));
  const tracks=atoms(moov,8).filter(a=>type(a)==='trak' &&
      child(child(a,'mdia'),'hdlr').toString('ascii',16,20)==='vide');
  assert.equal(tracks.length,1);
  const track=Buffer.from(tracks[0]);
  const table=child(child(child(track,'mdia'),'minf'),'stbl');
  const offsets=child(table,'stco'), sizes=child(table,'stsz'), groups=child(table,'stsc');
  assert(offsets && sizes && groups);
  const header=child(moov,'mvhd');
  child(track,'tkhd').copy(header,24,28,32); // track duration in the movie timescale (version 0)
  const chunks=[], total=offsets.readUInt32BE(12);
  const count=groups.readUInt32BE(12), fixed=sizes.readUInt32BE(12);
  const start=mdat.byteOffset-input.byteOffset;
  let cursor=ftyp.length+8+header.length+track.length+8, row=0, sample=0;
  for(let i=0;i<total;i++) {
    if(row+1<count && groups.readUInt32BE(16+12*(row+1))===i+1) row++;
    const num=groups.readUInt32BE(20+12*row);
    let length=0;
    for(let j=0;j<num;j++,sample++) length+=fixed||sizes.readUInt32BE(20+sample*4);
    const offset=offsets.readUInt32BE(16+4*i);
    assert(offset>=start+8 && offset+length<=start+mdat.length);
    chunks.push(input.subarray(offset,offset+length));
    offsets.writeUInt32BE(cursor,16+4*i);
    cursor+=length;
  }
  assert.equal(sample,sizes.readUInt32BE(16));
  return Buffer.concat([ftyp,atom('moov',[header,track]),atom('mdat',chunks)]);
}

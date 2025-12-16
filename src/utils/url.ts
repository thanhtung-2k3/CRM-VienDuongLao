import Hls from 'hls.js';

const ConvertURLtoVideo = (url: string, src: HTMLVideoElement | null) => {
  const hls = new Hls();
  if (Hls.isMSESupported() && src != null) {
    hls.loadSource(String(url + '/index.m3u8'));
    hls.attachMedia(src)
    return () => {
      hls.destroy();
    };
  }
  
//   else if (src.canPlayType('application/vnd.apple.mpegurl')) {
//     src.src = url + '/index.m3u8';
//   }

  return null;
};

export { ConvertURLtoVideo };

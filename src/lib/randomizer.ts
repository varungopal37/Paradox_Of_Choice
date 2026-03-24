import { supabase } from './supabase';

export interface Website {
  id?: string;
  url: string;
  title?: string;
}

// Fallback list of classic weird/useless websites
export const FALLBACK_WEBSITES: Website[] = [
  { url: 'https://theuselessweb.com/', title: 'The Useless Web' },
  { url: 'https://pointerpointer.com/', title: 'Pointer Pointer' },
  { url: 'http://endless.horse/', title: 'Endless Horse' },
  { url: 'http://eelslap.com/', title: 'Eel Slap' },
  { url: 'http://papertoilet.com/', title: 'Paper Toilet' },
  { url: 'https://zoomquilt.org/', title: 'Zoomquilt' },
  { url: 'https://patatap.com/', title: 'Patatap' },
  { url: 'https://thisissand.com/', title: 'This is Sand' },
  { url: 'http://fallingfalling.com/', title: 'Falling Falling' },
  { url: 'https://findtheinvisiblecow.com/', title: 'Find the Invisible Cow' },
  { url: 'https://longdogechallenge.com/', title: 'Long Doge Challenge' },
  { url: 'https://cat-bounce.com/', title: 'Cat Bounce' },
  { url: 'https://www.window-swap.com/', title: 'Window Swap' },
  { url: 'http://corndog.io/', title: 'Corndog' },
  { url: 'https://alwaysjudgeabookbyitscover.com/', title: 'Always Judge A Book By Its Cover' },
  { url: 'https://thatsthefinger.com/', title: 'Thats The Finger' },
  { url: 'https://cant-not-tweet-this.com/', title: 'Cant Not Tweet This' },
  { url: 'http://weirdorconfusing.com/', title: 'Weird or Confusing' },
  { url: 'http://burymewithmymoney.com/', title: 'Bury Me With My Money' },
  { url: 'https://smashthewalls.com/', title: 'Smash The Walls' },
  { url: 'https://jacksonpollock.org/', title: 'Jackson Pollock' },
  { url: 'http://endless.horse/', title: 'Endless Horse' },
  { url: 'https://www.trypap.com/', title: 'Try Pap' },
  { url: 'http://www.republiquedesmangues.fr/', title: 'Republique Des Mangues' },
  { url: 'http://www.movenowthinklater.com/', title: 'Move Now Think Later' },
  { url: 'http://www.partridgegetslucky.com/', title: 'Partridge Gets Lucky' },
  { url: 'http://www.ismycomputeron.com/', title: 'Is My Computer On' },
  { url: 'http://www.koalastothemax.com/', title: 'Koalas To The Max' },
  { url: 'http://www.everydayim.com/', title: 'Everyday Im' },
  { url: 'http://randomcolour.com/', title: 'Random Colour' },
  { url: 'http://cat-bounce.com/', title: 'Cat Bounce' },
  { url: 'http://chrismckenzie.com/', title: 'Chris McKenzie' },
  { url: 'https://thezen.zone/', title: 'The Zen Zone' },
  { url: 'http://ninjaflex.com/', title: 'Ninja Flex' },
  { url: 'http://ihasabucket.com/', title: 'I Has A Bucket' },
  { url: 'http://corndogoncorndog.com/', title: 'Corndog on Corndog' },
  { url: 'http://www.hasthelargehadroncolliderdestroyedtheworldyet.com/', title: 'Has the Large Hadron Collider Destroyed The World Yet' },
  { url: 'http://ninjaflex.com/', title: 'Ninja Flex' },
  { url: 'http://iloveyoulikeafatladylovesapples.com/', title: 'I Love You Like A Fat Lady Loves Apples' },
  { url: 'http://chihuahuaspin.com/', title: 'Chihuahua Spin' },
  { url: 'http://corgiorgy.com/', title: 'Corgi Orgy' },
  { url: 'http://www.wutang-corp.com/', title: 'Wu Tang' },
  { url: 'http://unicodesnowmanforyou.com/', title: 'Unicode Snowman' },
  { url: 'http://chilloutandwatchsomecatgifs.com/', title: 'Chill Out And Watch Some Cat Gifs' },
  { url: 'http://tencents.info/', title: 'Ten Cents' },
  { url: 'http://procatinator.com/', title: 'Procatinator' },
  { url: 'http://www.staggeringbeauty.com/', title: 'Staggering Beauty' },
];

export async function getWebsites(): Promise<Website[]> {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('websites')
        .select('*')
        .eq('status', 'approved');
      
      if (!error && data && data.length > 0) {
        return data;
      }
    } catch (e) {
      console.error('Error fetching from Supabase, falling back to local list', e);
    }
  }
  return FALLBACK_WEBSITES;
}

import type { ImageMetadata } from 'astro';
import sweater from '../assets/sweater.jpg';
import hat from '../assets/hat.jpg';
import cable from '../assets/cable.jpg';
import inside from '../assets/inside.jpg';
import bag from '../assets/bag.jpg';
import pony from '../assets/pony.jpg';
import giraffe from '../assets/giraffe.jpg';
import snake from '../assets/snake.jpg';
import twotone from '../assets/twotone.jpg';
import olive from '../assets/olive.jpg';
import stripehat from '../assets/stripehat.jpg';
import slingbag from '../assets/slingbag.jpg';
import sampler from '../assets/sampler.jpg';
import koala from '../assets/koala.jpg';
import daisy from '../assets/daisy.jpg';
import elephants from '../assets/elephants.jpg';
import basket from '../assets/basket.jpg';
import pouchpink from '../assets/pouchpink.jpg';
import pouchnavy from '../assets/pouchnavy.jpg';
import earflap from '../assets/earflap.jpg';

export interface Work {
  img: ImageMetadata;
  alt: string;
  title: string;
  /** 作品來源：自己設計，或依哪一本書、哪一份織圖 */
  note: string;
  /** 12 欄格線中佔幾欄 */
  span: number;
  height: number;
  pos?: string;
}

export const original: Work[] = [
  { img: sweater, span: 7, height: 460, title: '麻花花樣毛衣', note: '自己選花樣、排花，依自己的尺寸製作', alt: '米灰色麻花花樣長袖毛衣' },
  { img: hat, span: 5, height: 460, pos: '50% 22%', title: '花朵愛心配色毛帽', note: '參考書中圖樣設計', alt: '有毛球的配色編織毛帽，織著花朵與愛心' },
  { img: cable, span: 6, height: 260, title: '毛衣的花樣細節', note: '編織過程', alt: '米灰色毛衣上的交叉與麻花花樣' },
  { img: inside, span: 6, height: 260, pos: '50% 100%', title: '毛帽的內側', note: '配色線在背面的樣子', alt: '毛帽翻開後看得到內側的配色線' },
];

// 書名與作者確認後補進 note
export const fromPattern: Work[] = [
  { img: bag, span: 3, height: 380, title: '葉紋麻花提袋', note: '依書中織圖製作', alt: '灰紫色麻花花樣提袋' },
  { img: pony, span: 3, height: 380, pos: '62% 50%', title: '段染小馬', note: '依書中織圖改版：換了縫合方式，加上尾巴', alt: '粉紫色段染線織成的小馬玩偶，背著白色鞍墊' },
  { img: giraffe, span: 3, height: 380, pos: '40% 50%', title: '長頸鹿玩偶', note: '依織圖製作', alt: '坐在沙發上的長頸鹿玩偶' },
  { img: snake, span: 3, height: 380, pos: '42% 60%', title: '蛇年擺飾', note: '依織圖製作', alt: '紅白兩條蛇在富士山前打成結的擺飾' },
];

// 來源（自己設計或哪份織圖）確認後，再移到上面兩區
export const more: Work[] = [
  { img: twotone, span: 4, height: 420, title: '雙色拼接毛衣', note: '2024', alt: '掛在衣架上的棕色與淺灰拼接長袖毛衣' },
  { img: olive, span: 5, height: 420, title: '橄欖綠麻花背心', note: '2024', alt: '橄欖綠色 V 領麻花背心' },
  { img: stripehat, span: 3, height: 420, title: '深藍條紋毛帽', note: '2024', alt: '深藍與米白細條紋毛帽' },
  { img: slingbag, span: 3, height: 380, title: '藍白斜紋提袋', note: '2024', alt: '藍白斜紋的圓底鉤針提袋' },
  { img: sampler, span: 5, height: 380, title: '藍綠花樣拼片', note: '2024', alt: '多種立體花樣方片拼接成的藍綠色織片' },
  { img: koala, span: 4, height: 380, title: '抱愛心的無尾熊', note: '2024', alt: '抱著紅色愛心的灰色無尾熊玩偶' },
  { img: daisy, span: 4, height: 340, title: '小花六角拼片', note: '2024', alt: '深藍底白花黃心的六角織片，排在桌上準備拼接' },
  { img: elephants, span: 5, height: 340, title: '兩隻小象', note: '2018', alt: '白色與粉紅色的鉤針小象玩偶，鼻子靠在一起' },
  { img: basket, span: 3, height: 340, title: '花朵收納籃', note: '2024', alt: '米色底、粉紅色花朵與愛心圖案的收納籃' },
  { img: pouchpink, span: 4, height: 300, title: '粉紫束口袋', note: '2024', alt: '粉紫色鏤空束口袋' },
  { img: pouchnavy, span: 4, height: 300, title: '深藍束口袋', note: '2024', alt: '深藍色束口袋與貓咪造型小織片' },
  { img: earflap, span: 4, height: 300, title: '磚紅護耳帽', note: '2022', alt: '磚紅色護耳毛帽' },
];

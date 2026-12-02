/* Výpravy Sáry a Fíly – aplikace. Data jsou v telefonu (IndexedDB) a ve společném úložišti Supabase. */
(function(){
'use strict';
const {scene,spr}=window.SCENES;
const BUILTIN=(window.IDEAS||[]).map(x=>({...x,id:String(x.id)}));


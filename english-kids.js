const topics=['Hello','Family','Numbers','School','Home','Food','Body','Clothes','Places','Travel','Jobs','Weather','Hobbies','Mobile','Review'];
const curriculum=topics.map((topic,i)=>({
 unit:topic,
 days:Array.from({length:30},(_,d)=>({
  day:d+1,time:35,
  lessons:{
   vocabulary:[topic+' word '+(d+1)+' = كلمة جديدة بالصورة','Say it out loud = قولها بصوت عالي'],
   grammar:'I am / This is + '+topic,
   reading:'Hello! This is '+topic+'.',
   listening:'Listen and repeat: '+topic,
   speaking:'What is this? This is '+topic+'.',
   writing:'اكتب الكلمة 3 مرات: '+topic,
   review:'لعبة سريعة واختبار اليوم '+(d+1)
  }
 }))
}));
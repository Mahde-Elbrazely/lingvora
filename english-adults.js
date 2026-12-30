const topics=['Introductions','Family','Time','Study','Daily Life','Restaurant','Health','Shopping','Directions','Travel','Work','Weather','Hobbies','Technology','Real Situations'];
const curriculum=topics.map((topic,i)=>({
 unit:topic,
 days:Array.from({length:30},(_,d)=>({
  day:d+1,time:60,
  lessons:{
   vocabulary:[topic+' useful phrase '+(d+1),'Use it in a real situation'],
   grammar:'Practical grammar '+(d+1)+' for '+topic,
   reading:'Read a real text about '+topic+'.',
   listening:'Listen to a real conversation about '+topic+'.',
   speaking:'Role play: a real situation about '+topic+'.',
   writing:'Write a message or email about '+topic+'.',
   review:'Final check day '+(d+1)+' about '+topic
  }
 }))
}));
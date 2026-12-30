const topics=['Introductions','Family','Time','School','Daily Life','Food','Health','Shopping','Directions','Travel','Jobs','Weather','Hobbies','Technology','Real Situations'];
const curriculum=topics.map((topic,i)=>({
 unit:topic,
 days:Array.from({length:30},(_,d)=>({
  day:d+1,time:50,
  lessons:{
   vocabulary:[topic+' vocabulary '+(d+1),'Example sentence about '+topic],
   grammar:'Grammar rule '+(d+1)+' about '+topic,
   reading:'Read a short paragraph about '+topic+'.',
   listening:'Listen to a dialogue about '+topic+'.',
   speaking:'Talk with a partner about '+topic+'.',
   writing:'Write 5 sentences about '+topic+'.',
   review:'Quiz day '+(d+1)+' about '+topic
  }
 }))
}));
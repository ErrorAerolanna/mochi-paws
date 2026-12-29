// Settings are optional for v1 saves. Temporary scenes never overwrite a saved room.
export const rooms=['room','spring','sea','sunset','sleep','bath','kitchen','park']
export const titles=['คืนหิมะ','สวนซากุระ','บ้านริมทะเล','เย็นริมฟูจิ','ห้องนอน','ห้องอาบน้ำ','ครัวโมจิ','สวนวิ่งเล่น']
export function timeRoom(hour){return hour<5?4:hour<11?1:hour<16?2:hour<19?3:hour<22?0:4}
export function resolveRoom(mode,home,activity,hour){
 if(!home)return 0
 if(Number.isInteger(mode)&&mode>=0&&mode<rooms.length)return mode
 return ({food:6,wash:5,sleep:4,ball:7,catch:7,memory:0})[activity]??timeRoom(hour)
}

'use strict';
const prices = {
  Standard: {Annual:[6000,7200], Monthly:[600,750]},
  Premium: {Annual:[11999,14400], Monthly:[1250,1500]}
};
function estimate({tier,cycle,members,guests,single,release}) {
  if(![members,guests,single,release].every(n=>Number.isInteger(n)&&n>=0&&n<=100000))
    throw Error('Use whole numbers between 0 and 100,000 in every field.');
  const paid = members + guests;
  if(members===0) throw Error('Include at least one active workspace member.');
  if(release>=paid) throw Error('Leave at least one paid seat. Cancellation is outside this estimate.');
  const [oldRate,newRate] = prices[tier][cycle];
  const before = paid*oldRate, renewal = paid*newRate, remaining = paid-release;
  return {paid,remaining,before,renewal,newRate,final:remaining*newRate,
    required:paid-Math.floor(before/newRate),annualDifference:remaining*(prices[tier].Monthly[1]*12-prices[tier].Annual[1])};
}
if(typeof module!=='undefined') module.exports={estimate};
if(typeof document!=='undefined') {
  const el=id=>document.getElementById(id);
  const usd=c=>(c/100).toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:c%100?2:0});
  const count=n=>n+' seat'+(n===1?'':'s');
  const fields=['members','guests','single','release'];
  const text=(id,t)=>{el(id).textContent=t;};
  let records=[];
  function render(){
    const tier=el('tier').value,cycle=el('cycle').value;
    const input={tier,cycle,...Object.fromEntries(fields.map(k=>[k,el(k).valueAsNumber]))};
    let result;
    try{result=estimate(input);}
    catch(e){
      text('error',e.message);
      for(const id of ['total','rate','bars','gap','target','compare']) text(id,'');
      text('label','Check the workspace details');
      el('export').disabled=el('print').disabled=true;
      records=[];
      return;
    }
    text('error','');
    el('export').disabled=el('print').disabled=false;
    const {paid,remaining,before,renewal,newRate,final,required,annualDifference}=result;
    const period=cycle==='Annual'?'year':'month';
    text('label',tier+' · Estimated '+(cycle==='Annual'?'annual':'monthly')+' renewal');
    text('total',usd(final));
    text('rate',count(remaining)+' × '+usd(newRate)+' per '+period);
    el('bars').replaceChildren();
    for(const [name,amount] of [['Current price · '+count(paid),before],['New price · same seats',renewal],['Your scenario · '+count(remaining),final]]){
      const legend=document.createElement('div'),value=document.createElement('b');
      legend.className='legend'; legend.textContent=name; value.textContent=usd(amount);legend.append(value);
      const track=document.createElement('div'),fill=document.createElement('i');
      track.className='bar';fill.style.width=(amount/renewal*100)+'%';track.append(fill);el('bars').append(legend,track);
    }
    const change=final-before;
    text('gap',change===0?'Within budget at the same cost':usd(Math.abs(change))+(change>0?' more':' less')+' per '+period+' than today');
    const additional=required-input.release;
    text('target',required===paid?'A paid plan with one seat cannot stay within this budget.':additional>0?
      'To stay within '+usd(before)+', review '+count(additional)+(input.release?' more':'')+' for possible release. Keep all access your team still needs.':
      'This scenario frees '+usd(renewal-final)+' per '+period+' compared with keeping all '+paid+' paid seats at renewal.');
    text('compare','For '+count(remaining)+', the new annual list price is '+usd(annualDifference)+' below twelve monthly payments. Check the commitment before changing terms.');
    records=[['plan','billing','members','multi_board_guests','single_board_guests','billable','released','remaining','current_usd','new_same_seats_usd','scenario_usd','annual_vs_12_months_usd','new_rates_from'],
      [tier,cycle,input.members,input.guests,input.single,paid,input.release,remaining,...[before,renewal,final,annualDifference].map(x=>(x/100).toFixed(2)),'2027-02-01']];
  }
  document.querySelectorAll('input,select').forEach(x=>x.addEventListener('input',render));
  el('reset').onclick=()=>{fields.forEach((k,i)=>el(k).value=[20,5,0,0][i]);el('tier').selectedIndex=el('cycle').selectedIndex=0;render();};
  el('print').onclick=()=>window.print();
  el('export').onclick=()=>{
    if(!records.length) return;
    const url=URL.createObjectURL(new Blob([records.map(row=>row.join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));
    const link=document.createElement('a');link.href=url;link.download='seatcheck-renewal.csv';link.click();setTimeout(()=>URL.revokeObjectURL(url),5000);
  };
  render();
}

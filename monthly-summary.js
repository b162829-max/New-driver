function monthlyWhatsAppSummary(rows, month){
let uberCredit=0,uberCash=0;
let yangoCredit=0,yangoCash=0;
let boltCredit=0,boltCash=0;
let ownTrip=0,companyTrip=0;
let totalCash=0,grand=0;

rows.forEach(d=>{
let u=d.services?.Uber||{};
let y=d.services?.Yango||{};
let b=d.services?.Bolt||{};
let o=d.services?.['Own Trip']||{};
let c=d.services?.['Company Trip']||{};

uberCredit+=Number(u.credit||0);
uberCash+=Number(u.cash||0);
yangoCredit+=Number(y.credit||0);
yangoCash+=Number(y.cash||0);
boltCredit+=Number(b.credit||0);
boltCash+=Number(b.cash||0);

ownTrip+=Number(o.cash||0)+Number(o.card||0)+Number(d.other?.['OWN Trip']||0);
companyTrip+=Number(c.amount||0);

totalCash+=Number(u.cash||0)+Number(y.cash||0)+Number(b.cash||0)+Number(o.cash||0)+Number(d.other?.['OWN Trip']||0);
grand+=Number(d.total||0);
});

let totalCredit=uberCredit+yangoCredit+boltCredit;

return [
'📊 MONTHLY SUMMARY',
'',
'Uber Credit Total: AED '+money(uberCredit),
'Uber Cash Total: AED '+money(uberCash),
'Yango Credit Total: AED '+money(yangoCredit),
'Yango Cash Total: AED '+money(yangoCash),
'Bolt Credit Total: AED '+money(boltCredit),
'Bolt Cash Total: AED '+money(boltCash),
'OWN Trip Total: AED '+money(ownTrip),
'Company Trip Total: AED '+money(companyTrip),
'',
'Total Credit (Uber + Yango + Bolt): AED '+money(totalCredit),
'Total All Cash: AED '+money(totalCash),
'GRAND TOTAL: AED '+money(grand)
].join('\n');
}

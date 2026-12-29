import{Yn as e}from"./demarrage-DjEKT50q.js";import{t}from"./main-Cgza3gjP.js";var n={canaries:`canary islands`,thoune:`thun`,suisse:`switzerland`,geneve:`geneva`,norvege:`norway`,finlande:`finland`,laponie:`lapland`,argentine:`argentina`,patagonie:`patagonia`,bolivie:`bolivia`,bretagne:`brittany`,normandie:`normandy`,corse:`corsica`,londres:`london`,edimbourg:`edinburgh`,ecosse:`scotland`,irlande:`ireland`,islande:`iceland`,lisbonne:`lisbon`,barcelone:`barcelona`,venise:`venice`,sicile:`sicily`,bruxelles:`brussels`,copenhague:`copenhagen`,vienne:`vienna`,athenes:`athens`,grece:`greece`,hambourg:`hamburg`,maroc:`morocco`,japon:`japan`,mexique:`mexico`,thailande:`thailand`,Allemagne:`Germany`,Espagne:`Spain`,Suisse:`Switzerland`,Norvège:`Norway`,Finlande:`Finland`,Argentine:`Argentina`,Bolivie:`Bolivia`,"Royaume-Uni":`United Kingdom`,Irlande:`Ireland`,Islande:`Iceland`,Italie:`Italy`,"Pays-Bas":`Netherlands`,Belgique:`Belgium`,Danemark:`Denmark`,Suède:`Sweden`,Autriche:`Austria`,Tchéquie:`Czechia`,Hongrie:`Hungary`,Grèce:`Greece`,Turquie:`Turkey`,Maroc:`Morocco`,Japon:`Japan`,"États-Unis":`United States`,Mexique:`Mexico`,Thaïlande:`Thailand`,Indonésie:`Indonesia`},r=new Set([`nice`,`florence`,`milan`]),i=`(?<=\\b(?:a|to|in|from|near|vers|visite de|visiter|week-?end|weekend|voyage|trip) )`,a=`(?= *(?:$|[^a-z ]|(?:a|au|avec|en|entre|et|sous|pour|and|with|in|for)\\b))`,o=`berlin|Allemagne|Europe|52.52|13.4
tenerife|Espagne|Europe|28.29|-16.63
canaries|Espagne|Europe|28.1|-15.4
suisse|Suisse|Europe|46.95|7.45
thoune|Suisse|Europe|46.76|7.63
montreux|Suisse|Europe|46.43|6.91
geneve|Suisse|Europe|46.2|6.14
zurich|Suisse|Europe|47.37|8.54
norvege|Norvège|Europe|59.91|10.75
oslo|Norvège|Europe|59.91|10.75
bergen|Norvège|Europe|60.39|5.32
tromso|Norvège|Europe|69.65|18.96
lofoten|Norvège|Europe|68.2|14.4
finlande|Finlande|Europe|60.17|24.94
helsinki|Finlande|Europe|60.17|24.94
laponie|Finlande|Europe|66.5|25.73
argentine|Argentine|Amérique du Sud|-34.6|-58.38
buenos aires|Argentine|Amérique du Sud|-34.6|-58.38
patagonie|Argentine|Amérique du Sud|-50.34|-72.26
bolivie|Bolivie|Amérique du Sud|-16.5|-68.15
lyon|France|Europe|45.76|4.84
marseille|France|Europe|43.3|5.37
bordeaux|France|Europe|44.84|-.58
nice|France|Europe|43.7|7.27
lille|France|Europe|50.63|3.06
nantes|France|Europe|47.22|-1.55
strasbourg|France|Europe|48.57|7.75
toulouse|France|Europe|43.6|1.44
biarritz|France|Europe|43.48|-1.56
annecy|France|Europe|45.9|6.13
chamonix|France|Europe|45.92|6.87
bretagne|France|Europe|48.12|-1.68
normandie|France|Europe|49.18|-.37
deauville|France|Europe|49.36|.07
etretat|France|Europe|49.71|.2
corse|France|Europe|41.93|8.74
londres|Royaume-Uni|Europe|51.51|-.13
edimbourg|Royaume-Uni|Europe|55.95|-3.19
ecosse|Royaume-Uni|Europe|55.95|-3.19
dublin|Irlande|Europe|53.35|-6.26
irlande|Irlande|Europe|53.35|-6.26
islande|Islande|Europe|64.15|-21.94
lisbonne|Portugal|Europe|38.72|-9.14
porto|Portugal|Europe|41.15|-8.61
madrid|Espagne|Europe|40.42|-3.7
barcelone|Espagne|Europe|41.39|2.17
seville|Espagne|Europe|37.39|-5.98
rome|Italie|Europe|41.9|12.5
milan|Italie|Europe|45.46|9.19
venise|Italie|Europe|45.44|12.32
florence|Italie|Europe|43.77|11.26
naples|Italie|Europe|40.85|14.27
sicile|Italie|Europe|38.12|13.36
amsterdam|Pays-Bas|Europe|52.37|4.9
bruxelles|Belgique|Europe|50.85|4.35
bruges|Belgique|Europe|51.21|3.22
copenhague|Danemark|Europe|55.68|12.57
stockholm|Suède|Europe|59.33|18.07
vienne|Autriche|Europe|48.21|16.37
prague|Tchéquie|Europe|50.08|14.44
budapest|Hongrie|Europe|47.5|19.04
athenes|Grèce|Europe|37.98|23.73
grece|Grèce|Europe|37.98|23.73
essen|Allemagne|Europe|51.49|7.04
hambourg|Allemagne|Europe|53.55|9.99
munich|Allemagne|Europe|48.14|11.58
istanbul|Turquie|Europe|41.01|28.98
marrakech|Maroc|Afrique|31.63|-7.99
maroc|Maroc|Afrique|31.63|-7.99
tokyo|Japon|Asie|35.68|139.69
japon|Japon|Asie|35.68|139.69
kyoto|Japon|Asie|35.01|135.77
new york|États-Unis|Amérique du Nord|40.71|-74.01
montreal|Canada|Amérique du Nord|45.5|-73.57
canada|Canada|Amérique du Nord|45.5|-73.57
mexique|Mexique|Amérique du Nord|19.43|-99.13
thailande|Thaïlande|Asie|13.76|100.5
bali|Indonésie|Asie|-8.41|115.19`.split(`
`).map(e=>{let[o=``,s=``,c=``,l,u]=e.split(`|`);return{motif:function(e){let t=`\\b(?:${[e,n[e]].filter(Boolean).join(`|`)})\\b`;return new RegExp(r.has(e)?`${i}${t}${a}|^${t}(?= *(?:$|[^a-z ]))`:t)}(o),pays:(e=>t===`en`?n[e]??e:e)(s),continent:c,latitude:Number(l),longitude:Number(u)}}),s=/^(?:un |une |notre |le |a |our )?(?:week-?end|voyage|séjour|vacances|trip|holidays?)(?: (?:à|a|au|aux|en|in|to))? /iu;function c({titre:t,lieu:n=``}){let r=e(t),i=o.map(({motif:e})=>e.exec(r)).find(e=>e!==null);if(i){let e=t.slice(i.index,i.index+i[0].length);return e.charAt(0).toUpperCase()+e.slice(1)}let a=(n.split(`,`)[0]??``).trim();return(a&&!/\d/.test(a)?a:t.replace(s,``)).slice(0,60)}export{c as n,o as t};
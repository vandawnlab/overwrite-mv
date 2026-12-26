const {createCanvas,Path2D,loadImage}=require('@napi-rs/canvas'),{root}=require('./sources.cjs')
const {floor,sin,cos,PI}=Math,TAU=PI*2,sat=x=>Math.min(1,Math.max(0,x)),window={},document={createElement:()=>createCanvas(2048,1280)}
function R(i){let x=Math.sin(i*43.271+3.57)*9234.213;return x-floor(x)}
function T(g,x=0,y=0,z=1,r=0,a=1){g.save();g.translate(x,y);if(r)g.rotate(r);if(z!==1)g.scale(z,z);g.globalAlpha*=sat(a)}
function rect(g,x,y,w,h,c,a=1){let u=g.globalAlpha;g.globalAlpha*=sat(a);g.fillStyle=c;g.fillRect(x,y,w,h);g.globalAlpha=u}
function ring(g,x,y,r,c,w=1,a=1,b=0,e=TAU,ry=r){if(r<=0||ry<=0)return;let u=g.globalAlpha;g.globalAlpha*=sat(a);g.beginPath();g.ellipse(x,y,r,ry,0,b,e);if(w){g.strokeStyle=c;g.lineWidth=w;g.stroke()}else{g.fillStyle=c;g.fill()}g.globalAlpha=u}
function path(g,str,col,edge,w=1){let p=new Path2D(str);if(col){g.fillStyle=col;g.fill(p)}if(edge){g.strokeStyle=edge;g.lineWidth=w;g.stroke(p)}}
// Left spear bearer. The two cut-off edges are flush with the 2048 × 1280 plate.
function leftMask(){
  return new Path2D(`
    M155 457
    C162 467 159 472 152 478 L151 486
    Q155 484 164 485 Q157 498 145 499
    L136 512 Q140 514 145 511
    C157 511 172 507 183 493
    Q184 502 174 516 Q196 520 209 525
    Q210 529 202 536 C217 544 214 566 206 579
    Q203 585 197 584 Q194 591 204 597
    Q195 606 187 623 L173 618 Q172 629 181 636
    C197 632 206 638 211 652 L208 666
    L218 663 L215 680 L218 685 L213 712
    Q216 735 226 752 Q248 764 256 777 L243 781
    L244 785 L238 785 Q244 803 253 808
    L268 814 L267 823 L276 838 L271 845
    Q297 870 309 867 L337 897 L359 922
    L316 893 L300 881 Q296 869 268 847
    L263 850 Q282 864 302 891
    C329 923 335 940 341 976 L339 972
    Q345 1011 336 1044 L335 1038 L330 1056
    C337 1015 330 971 303 940
    C298 964 296 984 286 1009
    C318 1078 367 1152 519 1190
    C444 1198 382 1191 348 1150
    Q340 1141 323 1141
    C269 1142 249 1125 245 1080 L243 1060
    L233 1054 L237 1093
    C235 1130 237 1166 258 1193
    C268 1208 278 1218 281 1240
    Q257 1229 233 1214 L231 1198
    Q230 1191 220 1180 Q217 1172 218 1151
    C213 1113 175 1044 155 998
    C156 1073 153 1143 185 1192
    L181 1196 L178 1223 L169 1223 L168 1210
    L161 1233 L121 1234
    Q150 1204 144 1158
    C139 1127 113 1078 111 1045
    Q107 1058 96 1058 L74 1070 L71 1095
    Q69 1124 16 1143 Q6 1145 0 1157
    L0 1043 L6 1011 L0 998 L0 805
    C20 773 44 724 61 669
    L44 669 Q31 684 0 682 L0 656
    Q28 657 38 647 L46 652 L55 652
    L49 642 Q64 630 66 618 L41 614
    Q56 610 66 597 Q65 579 54 562
    Q64 569 73 588
    Q92 565 100 541 L97 535 Q97 522 100 513
    L111 529 Q108 513 128 500
    L129 510 L135 506
    Q128 496 135 484 Q141 491 141 499
    Q148 492 150 483 L150 479
    Q139 473 155 457 Z
  `);
}

// Source-space matte for the short-haired runner, registered to the 2048 × 1280 gallery.
function runnerMask(){
  return new Path2D(`
    M 1350 669
    C 1348 641 1367 626 1389 629
    Q 1423 632 1438 652
    Q 1449 647 1458 620
    C 1459 641 1462 656 1446 666
    Q 1450 672 1452 680
    Q 1460 680 1464 684
    L 1456 686
    C 1467 701 1472 720 1462 728
    Q 1464 721 1461 716
    Q 1460 727 1454 731
    Q 1457 724 1451 716
    Q 1454 733 1449 738
    Q 1453 723 1447 716
    Q 1448 728 1436 739
    C 1453 734 1478 742 1473 760
    L 1473 769 L 1476 771 L 1476 788 L 1491 791
    L 1487 810 L 1493 821 L 1499 814
    Q 1519 815 1523 824 L 1538 826
    L 1536 819 Q 1553 816 1560 823
    L 1564 830 L 1577 827 L 1595 835 L 1592 844
    Q 1599 862 1596 882
    L 1610 884
    C 1629 875 1642 858 1648 845
    Q 1652 839 1652 854
    Q 1661 845 1658 853
    C 1654 865 1640 869 1628 897
    C 1633 904 1644 908 1641 919
    Q 1624 907 1612 905
    L 1591 900 Q 1588 923 1583 938
    L 1570 933 Q 1550 970 1517 990
    L 1546 1030 Q 1551 1045 1561 1043
    Q 1590 1022 1644 1028
    L 1653 1026 L 1673 1015 L 1687 1036
    Q 1712 1055 1713 1094
    L 1704 1096
    Q 1676 1054 1648 1046
    Q 1607 1046 1564 1069
    Q 1551 1078 1544 1073
    Q 1507 1040 1468 1016
    L 1459 1019
    C 1445 1044 1435 1060 1438 1083
    C 1440 1115 1421 1134 1410 1158
    Q 1390 1184 1387 1228
    Q 1371 1227 1360 1215
    C 1348 1209 1318 1203 1304 1183
    Q 1306 1170 1315 1175
    Q 1341 1190 1377 1179
    C 1390 1153 1399 1117 1405 1090
    Q 1410 1074 1408 1053
    Q 1407 1040 1413 1019
    L 1402 1019 Q 1397 929 1390 850
    L 1365 825 Q 1367 796 1373 781
    Q 1371 767 1372 748
    Q 1367 751 1364 759
    Q 1361 748 1373 739
    C 1369 728 1364 713 1344 706
    L 1344 678 L 1354 676 L 1357 663
    Q 1352 664 1350 669 Z

    M 1441 751
    Q 1454 759 1460 769
    L 1469 770 L 1469 756
    Q 1466 744 1441 751 Z
  `);
}

// Rightmost figure. Coordinates are in the original 2048 x 1280 artwork.
// The two interior contours run counterclockwise for either winding rule.
const shape = `
 M1863 511
 C1873 527 1887 521 1901 538
 Q1906 546 1915 548
 L1923 549
 Q1918 545 1914 538
 Q1921 538 1928 542
 L1924 535
 Q1912 535 1905 524
 Q1913 524 1918 527
 L1912 515
 Q1898 515 1894 506
 Q1900 504 1906 507
 L1903 504
 Q1894 497 1899 483
 Q1909 491 1907 503
 L1916 514
 Q1914 508 1920 502
 Q1927 515 1921 521
 L1929 539
 Q1930 533 1937 529
 Q1942 546 1936 550
 C1960 557 1970 574 1974 602
 C1978 632 1995 664 2020 677
 Q2002 680 1980 666
 C1998 720 2022 783 2048 818
 L2048 854
 Q2010 853 1988 816
 Q1985 830 1975 845
 C1997 873 2027 904 2048 916
 L2048 948
 Q2007 943 1973 916
 Q2011 950 2048 961
 L2048 1112
 L2013 1069
 C2020 1095 2032 1129 2048 1149
 L2048 1177
 C2042 1192 2032 1210 2033 1227
 Q2019 1231 1990 1230
 Q1994 1225 2013 1219
 Q2027 1164 2019 1146
 C2007 1119 1967 1080 1946 1049
 Q1911 1027 1906 1001
 L1902 972
 L1881 966
 Q1875 984 1868 1007
 C1866 1027 1874 1050 1864 1073
 C1855 1098 1816 1142 1813 1174
 Q1811 1183 1826 1198
 L1816 1230 L1810 1230
 Q1812 1214 1802 1210
 L1778 1228 Q1768 1236 1725 1233
 C1744 1227 1767 1203 1786 1181
 C1813 1128 1828 1080 1828 1001
 Q1829 981 1842 941
 L1832 905 Q1814 893 1798 870
 L1828 837 L1820 827 L1864 795
 L1844 806 L1830 782 L1814 773
 L1808 764 Q1798 757 1794 728
 L1793 724 L1804 722
 L1802 715 L1807 714
 L1803 705 L1799 706 L1796 693
 L1803 690 L1807 685 L1810 688 L1821 682
 L1832 708 L1850 762 L1859 764
 Q1856 749 1858 734 Q1848 711 1849 702
 Q1850 698 1866 693 L1888 672
 Q1875 676 1868 670
 Q1883 672 1891 662 L1895 649
 L1875 652 Q1872 652 1870 641
 L1865 635 L1862 623 Q1870 619 1871 609
 Q1869 616 1861 618 L1868 612
 C1841 584 1863 561 1888 555
 Q1878 553 1872 543 L1881 546
 Q1869 538 1863 511 Z

 M1835 781 L1844 802 L1857 795 L1849 792 L1862 789 Z

 M1933 734
 L1913 757 L1917 792
 Q1935 793 1951 799
 Q1939 767 1933 734 Z
`;
function rightMask(){return new Path2D(shape)}

function grad(g,x,y,X,Y,col){
 const a=g.createLinearGradient(x,y,X,Y);for(const [i,c] of col)a.addColorStop(i,c);return a
}

const portals=[
 'M1730 848 V246 Q1760 222 1764 186 H1738 Q1757 69 1860 22 H2011 V149 H2048 V639 Q1950 759 1730 848Z',
 'M1292 933 V246 Q1323 227 1325 186 H1304 Q1320 91 1423 22 H1582 Q1685 82 1704 186 H1678 Q1680 219 1712 246 V856 Q1641 890 1575 919 L1548 933Z',
 'M815 933 V246 Q847 228 848 186 H827 Q840 90 940 22 H1143 Q1255 85 1265 186 H1241 Q1247 222 1274 246 V933Z',
 'M346 933 V246 Q379 220 380 186 H357 Q374 77 473 22 H675 Q770 82 787 186 H763 Q764 221 797 246 V933Z',
 'M0 933 V149 H39 V22 H201 Q298 82 315 186 H294 Q294 218 328 246 V933Z'
].map(d=>new Path2D(d));
const creature=()=>new Path2D(`M951 851 Q946 825 995 806 C1038 746 1150 806 1231 768 Q1235 799 1135 819 Q1164 823 1194 815 Q1172 837 1117 835 Q1090 866 1030 830 Q1054 867 1013 896
 L1020 906 Q1032 906 1036 916 L1075 924 L1084 929 C1101 916 1097 856 1155 848 Q1201 842 1213 866 Q1263 896 1246 914 Q1235 923 1228 921 Q1240 891 1200 905 Q1184 928 1166 966 L1156 964 L1161 971 Q1123 1004 1067 961 L1075 971 L1052 964 L1047 977 L1058 984 L1056 1005 L1041 997 Q1015 997 1008 963 L997 945 L996 933 Q993 955 974 955 L987 919 L987 899 Q948 891 961 871 L960 852 Q958 866 951 851Z`);
const prism=()=>new Path2D('M486 961 L540 869 L644 823 L651 820 L726 935 L677 1045 L581 1060Z');
const shards=['M513 817 L529 791 L560 773 L577 793 L568 833 L531 839Z','M624 751 L650 724 L674 751 L644 771Z','M570 715 L578 706 L588 725 L579 729Z'].map(p=>new Path2D(p));
const anchor=[[1930,1234],[1455,1227],[1080,929],[606,943],[153,1236]];
const bounds=[[1715,475,333,767],[1297,615,425,622],[942,760,321,253],[478,812,255,255],[0,449,526,799]];
const cloud=(g,lit)=>{
 // Continue the flowering trees behind the entrant. No empty view of
 // this window is present in the set. Keep the star and the dome intact.
 T(g);g.clip(portals[0]);
 const palette=lit?['#948dd0','#a59cdb','#c7b9ef','#dfccf7','#fbe1fd','#fff5ed']:['#40385c','#47405d','#534969','#62577b','#706080','#86748f'];
 const [dark,med,light,pale,petals,points]=palette;
 rect(g,1728,417,320,532,grad(g,0,417,0,879,[[0,dark+'00'],[.11,dark],[.60,med],[1,pale]]));
 path(g,'M1729 430 Q1782 493 1881 557 Q1948 597 2050 480 V949 H1729Z',light);
 path(g,'M1729 676 Q1795 603 1875 609 Q1975 620 2050 537 V946 H1729Z',pale);
 for(let i=0;i<340;i++){
   const n=floor(i/85),f=i%85/85,seq=i*17+5;
   const x=1725+335*f+25*(R(seq)-.5),y=426+123*sin(f*2.78)+n*103+62*(R(seq+1)-.5);
   const rad=7+R(seq+6)*24;
   const shade=palette[Math.min(5,2+floor(R(seq+13)*2.29)+n%2)];
   ring(g,x,y,rad,shade,0,.94,0,TAU,rad*.81);
   if(R(seq+11)>.42)continue;
   const size=3+9*R(seq+10);
   T(g,x-4,y-7,1,R(seq+2)*6,.93);
   for(let j=0;j<5;j++){
      g.rotate(TAU/5);ring(g,size*.9,0,size,petals,0,.97,0,TAU,size*.59);
   }
   ring(g,0,0,size*.5,points,0,.96);g.restore()
 }
 g.restore()
}
function stairs(g){
 // The right balustrade is painted on the fixed layer, outside the exposures.
 const edge=new Path2D('M1498 966 Q1889 821 2050 637 V992 H1498Z');
 g.fillStyle='#a4a9e0';g.fill(edge);
 T(g);g.clip(edge);
 for(let i=0;i<8;i++){
   const x=1546+70*i,y=947-27*i-i*i*2.28;
   T(g,x,y,1,-.26);
   path(g,'M0 0 Q36 40 0 101 Q-36 42 0 0Z','#d3bfeb','#f9d8eb',2.6);
   path(g,'M0 14 Q22 39 0 85 Q-21 41 0 14Z',i%2?'#8e9ee1':'#e699cf');
   g.restore()
 }
 g.restore();
 for(const [n,c,w] of [[9,'#edd3ff',9],[1,'#fff5e8',12],[-5,'#e6b8ea',2]]){
   g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(1498,966+n);g.quadraticCurveTo(1889,821+n,2050,637+n);g.stroke()
 }
}
function plate(){
 const c=document.createElement('canvas');c.width=2048;c.height=1280;return c.getContext('2d')
}
let stage;
function build(){
 const photos=window.rewindPhotos,base=photos[0];
 const fixed=plate(),bright=plate(),back=plate(),a=plate();
 const masks=[rightMask(),runnerMask(),creature(),prism(),leftMask()];
 fixed.drawImage(base,0,0);
 cloud(fixed,false);
 // Repeat the unobstructed frieze and floor, independent of the window lighting.
 fixed.drawImage(base,1120,933,416,57,1632,933,416,57);
 fixed.drawImage(base,765,990,458,290,1590,990,458,290);
 stairs(fixed);
 // One registered exposure per window. Each is isolated within the original
 // tracery, so neither columns nor the floor can inherit a shadow or a fade.
 bright.drawImage(base,0,0);
 for(let k=0;k<5;k++){
   T(bright);bright.clip(portals[k]);bright.drawImage(photos[k+1],0,0);
   if(k===0)cloud(bright,true);
   bright.restore()
 }
 // Restore the backlit artwork hidden behind each moving form, using the
 // unobstructed dark exposure and the measured channel gains of the glass.
 back.drawImage(base,0,0);const lit=back.getImageData(0,450,1732,500);
 const pix=lit.data;
 for(let off=0;off<pix.length;off+=4){pix[off]=2.54*pix[off]+3;pix[off+1]=2.61*pix[off+1]+3;pix[off+2]=2.26*pix[off+2]+2}
 back.putImageData(lit,0,450);
 for(let k=1;k<5;k++){
   T(a);a.fillStyle='#fff';a.strokeStyle='#fff';a.lineWidth=12;a.lineJoin='round';
   for(const sh of k===3?[masks[k],...shards]:[masks[k]]){a.fill(sh,'evenodd');a.stroke(sh)}
   a.restore()
 }
 a.globalCompositeOperation='source-in';a.drawImage(back.canvas,0,0);bright.drawImage(a.canvas,0,0);
 stairs(bright);

stage={fixed:fixed.canvas,light:bright.canvas}}
module.exports=async()=>{window.rewindPhotos=await Promise.all([0,1,2,3,4,5].map(i=>loadImage(root+'/trialRewind/0'+i+'.jpg')));build();return stage}

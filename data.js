/* ============================================================
   Movieog — shared data & rendering helpers
   Loaded by index.html, watch.html and channel.html
   ============================================================ */

// Converts "MM:SS" into "H:MM:SS" when minutes exceed 59 (fixes unrealistic durations like "171:46")
function formatDuration(durStr) {
    if (!durStr || durStr.indexOf(':') === -1) return durStr;
    const parts = durStr.split(':').map(Number);
    if (parts.length !== 2 || isNaN(parts[0]) || isNaN(parts[1])) return durStr;
    const totalMinutes = parts[0], seconds = parts[1];
    if (totalMinutes < 60) return durStr;
    const h = Math.floor(totalMinutes / 60);
    const m = totalMinutes % 60;
    return h + ':' + String(m).padStart(2,'0') + ':' + String(seconds).padStart(2,'0');
}

// ===== MOVIES =====
// Add a movie by copying one line below and changing the fields:
//   title      movie name (shown on the watch page)
//   category   "english" or "classic"  (decides which menu page it appears on)
//   img        poster image URL (2:3 portrait)
//   views      text like "186,897 Total views" (used for the Most Watched ranking)
//   episodes   one entry: date ("YYYY-MM-DD"), duration ("1:42:10"), thumbnail URL (16:9)
// New movies go at the END of the list: the "New Added" section shows the last 10.
const games = [
{ title:"Post 1", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/FxRULYtHWB.jpg", views:"9,863 Total views", episodes:[{title:"Video",date:"2005",duration:"2:03:00",thumbnail:"https://imglink.cc/cdn/2OLpgKm8sB.jpg"}] },
{ title:"Post 2", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/yHF49lrhNQ.jpg", views:"6,727 Total views", episodes:[{title:"Video",date:"2016",duration:"4:01:00",thumbnail:"https://imglink.cc/cdn/7SM0Vl_7aI.jpg"}] },
{ title:"Post 3", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/nisQTO6ODb.jpg", views:"8,742 Total views", episodes:[{title:"Video",date:"2008",duration:"2:16:00",thumbnail:"https://imglink.cc/cdn/vrIIxzijMk.jpg"}] },
{ title:"Post 4", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/ylUESAM13U.jpg", views:"7,842 Total views", episodes:[{title:"Video",date:"2009",duration:"3:15:00",thumbnail:"https://imglink.cc/cdn/xN2Qh-7rZ7.jpg"}] },
{ title:"Post 5", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/R0PeSrYGqj.jpg", views:"7,732 Total views", episodes:[{title:"Video",date:"2025",duration:"3:18:00",thumbnail:"https://imglink.cc/cdn/TUdRpBYPp7.jpg"}] },
{ title:"Post 6", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/ZMIBIUicz0.jpg", views:"8,525 Total views", episodes:[{title:"Video",date:"2008",duration:"2:39:00",thumbnail:"https://imglink.cc/cdn/-4e7IUXKN9.jpg"}] },
{ title:"Post 7", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/yKykZtzvDG.jpg", views:"7,505 Total views", episodes:[{title:"Video",date:"2025",duration:"2:40:00",thumbnail:"https://imglink.cc/cdn/g40AGXa7yl.jpg"}] },
{ title:"Post 8", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/oWBYoEXEBY.jpg", views:"7,109 Total views", episodes:[{title:"Video",date:"2015",duration:"3:38:00",thumbnail:"https://imglink.cc/cdn/TspGReNg8-.jpg"}] },
{ title:"Post 9", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/cudkp7eQ4R.jpg", views:"7,578 Total views", episodes:[{title:"Video",date:"2010",duration:"1:37:00",thumbnail:"https://imglink.cc/cdn/zLpYgNcWTA.jpg"}] },
{ title:"Post 10", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/DBb2YoaGkO.jpg", views:"8,097 Total views", episodes:[{title:"Video",date:"2007",duration:"2:10:00",thumbnail:"https://imglink.cc/cdn/w-ZBuBqYkI.jpg"}] },
{ title:"Post 11", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/99LcVk6b6P.jpg", views:"7,085 Total views", episodes:[{title:"Video",date:"2025",duration:"3:54:00",thumbnail:"https://imglink.cc/cdn/FaP53mSjtH.jpg"}] },
{ title:"Post 12", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/lmIRvSNA9t.jpg", views:"7,163 Total views", episodes:[{title:"Video",date:"2017",duration:"3:12:00",thumbnail:"https://imglink.cc/cdn/3tMUp9NSZG.jpg"}] },
{ title:"Post 13", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/8bl7ZhsxkP.jpg", views:"7,263 Total views", episodes:[{title:"Video",date:"2012",duration:"3:00:00",thumbnail:"https://imglink.cc/cdn/T-0W4Cw-gE.jpg"}] },
{ title:"Post 14", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/pzsnR_QYMv.jpg", views:"7,314 Total views", episodes:[{title:"Video",date:"2018",duration:"2:54:00",thumbnail:"https://imglink.cc/cdn/HNn8hS6-iv.jpg"}] },
{ title:"Post 15", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/5vbfA424uW.jpg", views:"6,526 Total views", episodes:[{title:"Video",date:"2025",duration:"2:07:00",thumbnail:"https://imglink.cc/cdn/ZxS3qWeoDb.jpg"}] },
{ title:"Post 16", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/cR4h0FYCPv.jpg", views:"6,316 Total views", episodes:[{title:"Video",date:"2019",duration:"3:55:00",thumbnail:"https://imglink.cc/cdn/w9-idmT1x_.jpg"}] },
{ title:"Post 17", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/YIHYGbaYCW.jpg", views:"5,696 Total views", episodes:[{title:"Video",date:"2012",duration:"2:36:00",thumbnail:"https://imglink.cc/cdn/vIVYaBB_vu.jpg"}] },
{ title:"Post 18", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/TPKJhPr3Gv.jpg", views:"6,558 Total views", episodes:[{title:"Video",date:"2011",duration:"1:10:00",thumbnail:"https://imglink.cc/cdn/EHq7o7Fg0x.jpg"}] },
{ title:"Post 19", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/Eji01wN69U.jpg", views:"7,637 Total views", episodes:[{title:"Video",date:"2024",duration:"3:20:00",thumbnail:"https://imglink.cc/cdn/Um3YjzJpA3.jpg"}] },
{ title:"Post 20", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/3leV6Vce3b.jpg", views:"7,642 Total views", episodes:[{title:"Video",date:"2016",duration:"1:34:00",thumbnail:"https://imglink.cc/cdn/-jOWCacqh5.jpg"}] },
{ title:"Post 21 ", epCount:1, categories:["english","classic"], img:"https://imglink.cc/cdn/cbm-GPl6jY.jpg", views:"4,577 Total views", episodes:[{title:"Video",date:"1999",duration:"2:05:00",thumbnail:"https://imglink.cc/cdn/EUs-h2d_pP.jpg"}] },
{ title:"Post 22", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/ixcxKY2wQn.jpg", views:"7,111 Total views", episodes:[{title:"Video",date:"2025",duration:"2:28:00",thumbnail:"https://imglink.cc/cdn/4IfpDpTaxB.jpg"}] },
{ title:"Post 23", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/OwupDjJma9.jpg", views:"6,589 Total views", episodes:[{title:"Video",date:"2016",duration:"3:09:00",thumbnail:"https://imglink.cc/cdn/P11-ja3nqB.jpg"}] },
{ title:"Post 24", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/haBrZp4v87.jpg", views:"6,113 Total views", episodes:[{title:"Video",date:"2025",duration:"2:25:00",thumbnail:"https://imglink.cc/cdn/q07E2JYEbY.jpg"}] },
{ title:"Post 25", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/yBdP8LObgX.jpg", views:"7,637 Total views", episodes:[{title:"Video",date:"2001",duration:"2:32:00",thumbnail:"https://imglink.cc/cdn/kuvc6w45DO.jpg"}] },
{ title:"Post 26", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/Jq3AC85cwH.jpg", views:"6,613 Total views", episodes:[{title:"Video",date:"2006",duration:"4:07:00",thumbnail:"https://imglink.cc/cdn/LpxVNFSUZL.jpg"}] },
{ title:"Post 27", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/4-_Nz-BQQu.jpg", views:"6,613 Total views", episodes:[{title:"Video",date:"2016",duration:"2:37:00",thumbnail:"https://imglink.cc/cdn/x0_TBCJtn9.jpg"}] },
{ title:"Post 28", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/W3niWFallF.jpg", views:"9,631 Total views", episodes:[{title:"Video",date:"2010",duration:"2:19:00",thumbnail:"https://imglink.cc/cdn/QRNCfkm5eA.jpg"}] },
{ title:"Post 29", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/fa017M4vnb.jpg", views:"8,107 Total views", episodes:[{title:"Video",date:"2018",duration:"3:18:00",thumbnail:"https://imglink.cc/cdn/YYPwT4gfCd.jpg"}] },
{ title:"Post 30", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/luLHfqSySX.jpg", views:"8,368 Total views", episodes:[{title:"Video",date:"2013",duration:"1:58:00",thumbnail:"https://imglink.cc/cdn/pueqseFIvA.jpg"}] },
{ title:"Post 31", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/kkcDAKTLdh.jpg", views:"7,688 Total views", episodes:[{title:"Video",date:"2017",duration:"3:53:00",thumbnail:"https://imglink.cc/cdn/XEYumq2qPN.jpg"}] },
{ title:"Post 32", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/g3YzJoPvxe.jpg", views:"6,695 Total views", episodes:[{title:"Video",date:"2024",duration:"4:08:00",thumbnail:"https://imglink.cc/cdn/Xv2cKSpwCU.jpg"}] },
{ title:"Post 33", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/GAJcgWsv3O.jpg", views:"7,580 Total views", episodes:[{title:"Video",date:"2011",duration:"2:36:00",thumbnail:"https://imglink.cc/cdn/_OBGpxC5lX.jpg"}] },
{ title:"Post 34", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/wxXSXD6WdB.jpg", views:"5,686 Total views", episodes:[{title:"Video",date:"2005",duration:"2:31:00",thumbnail:"https://imglink.cc/cdn/JzLXdJvYVa.jpg"}] },
{ title:"Post 35", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/q8isN_twHw.jpg", views:"7,589 Total views", episodes:[{title:"Video",date:"2011",duration:"2:32:34",thumbnail:"https://imglink.cc/cdn/oe9f1nGx06.jpg"}] },
{ title:"Post 36", epCount:1, categories:["japanese"], img:"https://imglink.cc/cdn/8bdartcB4e.jpg", views:"3,224 Total views", episodes:[{title:"Video",date:"2026",duration:"3:10:00",thumbnail:"https://imglink.cc/cdn/AkILFsPjSM.jpg"}] },
{ title:"Post 37", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/U1JDIXHlDA.jpg", views:"6,436 Total views", episodes:[{title:"Video",date:"2024",duration:"2:13:00",thumbnail:"https://imglink.cc/cdn/7v8SGDF_FG.jpg"}] },
{ title:"Post 38", epCount:1, categories:["japanese"], img:"https://imglink.cc/cdn/qzf2c19JAX.jpg", views:"4,129 Total views", episodes:[{title:"Video",date:"2026",duration:"2:20:00",thumbnail:"https://imglink.cc/cdn/fFsgggKdSS.jpg"}] },
{ title:"Post 39", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/SQlaEN2y8d.jpg", views:"6,527 Total views", episodes:[{title:"Video",date:"2009",duration:"3:06:00",thumbnail:"https://imglink.cc/cdn/-rRINpdJ-o.jpg"}] },
{ title:"Post 40", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/QlmhIrd1YM.jpg", views:"7,647 Total views", episodes:[{title:"Video",date:"2009",duration:"3:05:00",thumbnail:"https://imglink.cc/cdn/pxZKImpYb0.jpg"}] },
{ title:"Post 41", epCount:1, categories:["japanese"], img:"https://imglink.cc/cdn/Mdg4Eui-iw.jpg", views:"2,890 Total views", episodes:[{title:"Video",date:"2026",duration:"1:48:00",thumbnail:"https://imglink.cc/cdn/VhUBFvXQC-.jpg"}] },
{ title:"Post 42", epCount:1, categories:["japanese"], img:"https://imglink.cc/cdn/pNgEXgGxKy.jpg", views:"5,479 Total views", episodes:[{title:"Video",date:"2025",duration:"2:10:00",thumbnail:"https://imglink.cc/cdn/xY64nDjY1_.jpg"}] },
{ title:"Post 43", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/lsfyI4r1OS.jpg", views:"6,468 Total views", episodes:[{title:"Video",date:"2019",duration:"2:12:00",thumbnail:"https://imglink.cc/cdn/MhJW2E9FN1.jpg"}] },
{ title:"Post 44", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/LQbha-R8Q5.jpg", views:"6,742 Total views", episodes:[{title:"Video",date:"2023",duration:"3:19:00",thumbnail:"https://imglink.cc/cdn/EYcSAcAyTl.jpg"}] },
{ title:"Post 45", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/Lan21M7Aad.jpg", views:"5,474 Total views", episodes:[{title:"Video",date:"2010",duration:"3:03:00",thumbnail:"https://imglink.cc/cdn/AvBnOimtpz.jpg"}] },
{ title:"Post 46", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/OiuGnJ7t73.jpg", views:"4,753 Total views", episodes:[{title:"Video",date:"2026",duration:"2:58:00",thumbnail:"https://imglink.cc/cdn/edbL9dLYIw.jpg"}] },
{ title:"Post 47", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/YJ5ppBhr7G.jpg", views:"5,376 Total views", episodes:[{title:"Video",date:"2013",duration:"2:36:00",thumbnail:"https://imglink.cc/cdn/DsEDsK1Cfv.jpg"}] },
{ title:"Post 48", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/3ffpoRjb31.jpg", views:"2,373 Total views", episodes:[{title:"Video",date:"2013",duration:"1:49:00",thumbnail:"https://imglink.cc/cdn/ng0eJJUwqY.jpg"}] },
{ title:"Post 49", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/So9fNgtWM3.jpg", views:"1,728 Total views", episodes:[{title:"Video",date:"2026",duration:"4:22:00",thumbnail:"https://imglink.cc/cdn/S6riqFZjjJ.jpg"}] },
{ title:"Post 50", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/FhG6LsqT23.jpg", views:"3,646 Total views", episodes:[{title:"Video",date:"2022",duration:"1:50:00",thumbnail:"https://imglink.cc/cdn/Hy1v_2Z-V_.jpg"}] },
{ title:"Post 51", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/APg1d8PMAX.jpg", views:"2,752 Total views", episodes:[{title:"Video",date:"2025",duration:"2:13:00",thumbnail:"https://imglink.cc/cdn/m97B6XJ6fJ.jpg"}] },
{ title:"Post 52", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/u149BiEtqI.jpg", views:"4,853 Total views", episodes:[{title:"Video",date:"2026",duration:"2:22:00",thumbnail:"https://imglink.cc/cdn/4YD5dd-EbG.jpg"}] },
{ title:"Post 53", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/5r1WRHGd4Y.jpg", views:"2,642 Total views", episodes:[{title:"Video",date:"2026",duration:"1:31:00",thumbnail:"https://imglink.cc/cdn/m6oKnlzmAF.jpg"}] },
{ title:"Post 54", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/4gGg_pG1wZ.jpg", views:"3,854 Total views", episodes:[{title:"Video",date:"2004",duration:"1:20:00",thumbnail:"https://imglink.cc/cdn/Xc8XDs0_Y_.jpg"}] },
{ title:"Post 55", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/J3yvjuoqx9.jpg", views:"5,295 Total views", episodes:[{title:"Video",date:"2022",duration:"1:57:00",thumbnail:"https://imglink.cc/cdn/8scv_A9iqo.jpg"}] },
{ title:"Post 56", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/GJNeHcbkvx.jpg", views:"3,275 Total views", episodes:[{title:"Video",date:"2010",duration:"2:07:00",thumbnail:"https://imglink.cc/cdn/TFjmC_15oA.jpg"}] },
{ title:"Post 57", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/UF0Vk3YotI.jpg", views:"3,135 Total views", episodes:[{title:"Video",date:"2016",duration:"2:18:00",thumbnail:"https://imglink.cc/cdn/-gLFqqJbqY.jpg"}] },
{ title:"Post 58", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/e6gY1K2Qn1.jpg", views:"4,632 Total views", episodes:[{title:"Video",date:"2026",duration:"1:21:00",thumbnail:"https://imglink.cc/cdn/S3IHiaTo7s.jpg"}] },
{ title:"Post 59", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/EOfSOsiMsn.jpg", views:"3,742 Total views", episodes:[{title:"Video",date:"2004",duration:"1:40:00",thumbnail:"https://imglink.cc/cdn/SDKfTCdHam.jpg"}] },
{ title:"Post 60", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/JOw36uWqa8.jpg", views:"6,647 Total views", episodes:[{title:"Video",date:"2015",duration:"2:33:00",thumbnail:"https://imglink.cc/cdn/6UZcu-2aGc.jpg"}] },
{ title:"Post 61", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/ygLUwvT69B.jpg", views:"3,852 Total views", episodes:[{title:"Video",date:"2015",duration:"2:13:00",thumbnail:"https://imglink.cc/cdn/j5LrG1Eyvy.jpg"}] },
{ title:"Post 62", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/TA7vo-ZTax.jpg", views:"5,632 Total views", episodes:[{title:"Video",date:"2014",duration:"2:26:00",thumbnail:"https://imglink.cc/cdn/yHMrAsp1Ac.jpg"}] },
{ title:"Post 63", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/2wUyQARHir.jpg", views:"3,481 Total views", episodes:[{title:"Video",date:"2019",duration:"2:13:00",thumbnail:"https://imglink.cc/cdn/Cg0sDXoy7b.jpg"}] },
{ title:"Post 64", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/vw2Tzcyygf.jpg", views:"3,631 Total views", episodes:[{title:"Video",date:"2008",duration:"2:48:00",thumbnail:"https://imglink.cc/cdn/y4cdusQb9_.jpg"}] },
{ title:"Post 65", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/AAaw5dVA2V.jpg", views:"3,631 Total views", episodes:[{title:"Video",date:"2014",duration:"2:04:00",thumbnail:"https://imglink.cc/cdn/jPup2Rq8ES.jpg"}] },
{ title:"Post 66", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/hjjlX9zE7l.jpg", views:"4,831 Total views", episodes:[{title:"Video",date:"2021",duration:"1:45:00",thumbnail:"https://imglink.cc/cdn/LC-753gJOI.jpg"}] },
{ title:"Post 67", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/9Tu7Km4Jig.jpg", views:"4,831 Total views", episodes:[{title:"Video",date:"2019",duration:"1:53:00",thumbnail:"https://imglink.cc/cdn/kzIF5flZ09.jpg"}] },
{ title:"Post 68", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/XkRs4BWKoQ.jpg", views:"1,754 Total views", episodes:[{title:"Video",date:"2013",duration:"2:33:00",thumbnail:"https://imglink.cc/cdn/V3SjOPWboT.jpg"}] },
{ title:"Post 69", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/7nIOqsG6a6.jpg", views:"1,754 Total views", episodes:[{title:"Video",date:"2015",duration:"2:09:00",thumbnail:"https://imglink.cc/cdn/NGpVVNJVqi.jpg"}] },
{ title:"Post 70", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/_GtW7Cl697.jpg", views:"3,096 Total views", episodes:[{title:"Video",date:"2015",duration:"2:17:00",thumbnail:"https://imglink.cc/cdn/nHsj5pAI69.jpg"}] },
{ title:"Post 71", epCount:1, categories:["english","classic"], img:"https://imglink.cc/cdn/n0VpQD1QrI.jpg", views:"4,577 Total views", episodes:[{title:"Video",date:"1999",duration:"1:45:00",thumbnail:"https://imglink.cc/cdn/OCwdg1LsOK.jpg"}] },
{ title:"Post 72", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/9lSEaJO6Ki.jpg", views:"3,710 Total views", episodes:[{title:"Video",date:"2013",duration:"1:42:00",thumbnail:"https://imglink.cc/cdn/9QKmZh7BJy.jpg"}] },
{ title:"Post 73", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/W3AEXWeKtk.jpg", views:"2,858 Total views", episodes:[{title:"Video",date:"2022",duration:"1:40:00",thumbnail:"https://imglink.cc/cdn/qrW-v4HpUo.jpg"}] },
{ title:"Post 74", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/XCtEa_81My.jpg", views:"6,536 Total views", episodes:[{title:"Video",date:"2015",duration:"2:05:00",thumbnail:"https://imglink.cc/cdn/IBQH-ZEf12.jpg"}] },
{ title:"Post 75", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/ZXQp0O68YF.jpg", views:"4,689 Total views", episodes:[{title:"Video",date:"2013",duration:"1:49:00",thumbnail:"https://imglink.cc/cdn/su4KdqTW2B.jpg"}] },
{ title:"Post 76", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/4R4x7DHhFs.jpg", views:"2,656 Total views", episodes:[{title:"Video",date:"2025",duration:"1:47:00",thumbnail:"https://imglink.cc/cdn/trj_N7MJ3S.jpg"}] },
{ title:"Post 77", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/9pnHJxm077.jpg", views:"3,756 Total views", episodes:[{title:"Video",date:"2017",duration:"2:37:00",thumbnail:"https://imglink.cc/cdn/bb1jKfaBRS.jpg"}] },
{ title:"Post 78", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/8_NRAeT5vy.jpg", views:"4,108 Total views", episodes:[{title:"Video",date:"2013",duration:"1:55:00",thumbnail:"https://imglink.cc/cdn/YIOGLvIqIt.jpg"}] },
{ title:"Post 79", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/vPFNePd9RU.jpg", views:"4,108 Total views", episodes:[{title:"Video",date:"2012",duration:"1:36:00",thumbnail:"https://imglink.cc/cdn/pzR4JCh0jL.jpg"}] },
{ title:"Post 80", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/gBY1y9_vrU.jpg", views:"3,854 Total views", episodes:[{title:"Video",date:"2012",duration:"1:38:00",thumbnail:"https://imglink.cc/cdn/schCvjtenm.jpg"}] },
{ title:"Post 81", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/KIsVyhK-QF.jpg", views:"4,532 Total views", episodes:[{title:"Video",date:"2019",duration:"1:42:00",thumbnail:"https://imglink.cc/cdn/X42vSMmw_j.jpg"}] },
{ title:"Post 82", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/Y2BnJWyeRi.jpg", views:"2,647 Total views", episodes:[{title:"Video",date:"2011",duration:"3:06:00",thumbnail:"https://imglink.cc/cdn/LGu7Uu1VmM.jpg"}] },
{ title:"Post 83", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/Wi0qNBIQPb.jpg", views:"3,748 Total views", episodes:[{title:"Video",date:"2019",duration:"1:42:00",thumbnail:"https://imglink.cc/cdn/dy1vOH2CqQ.jpg"}] },
{ title:"Post 84", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/KkOaeeR5tv.jpg", views:"4,048 Total views", episodes:[{title:"Video",date:"2002",duration:"1:28:00",thumbnail:"https://imglink.cc/cdn/W6tixnTotp.jpg"}] },
{ title:"Post 85", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/w5P8klEfD4.jpg", views:"2,207 Total views", episodes:[{title:"Video",date:"2019",duration:"2:03:00",thumbnail:"https://imglink.cc/cdn/ggpebN09x-.jpg"}] },
{ title:"Post 86", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/PdyLgHfcsH.jpg", views:"5,742 Total views", episodes:[{title:"Video",date:"2016",duration:"2:08:00",thumbnail:"https://imglink.cc/cdn/d_hkL-Sfoq.jpg"}] },
{ title:"Post 87", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/Pseh96K_m_.jpg", views:"7,525 Total views", episodes:[{title:"Video",date:"2024",duration:"2:16:00",thumbnail:"https://imglink.cc/cdn/8Hdltv37xi.jpg"}] },
{ title:"Post 88", epCount:1, categories:["english","classic"], img:"https://imglink.cc/cdn/WSThRSIuQs.jpg", views:"4,474 Total views", episodes:[{title:"Video",date:"2000",duration:"1:43:00",thumbnail:"https://imglink.cc/cdn/V0JEoROtdz.jpg"}] },
{ title:"Post 89", epCount:1, categories:["english","classic"], img:"https://imglink.cc/cdn/aj9F1YUYas.jpg", views:"4.689 Total views", episodes:[{title:"Video",date:"2000",duration:"1:02:00",thumbnail:"https://imglink.cc/cdn/081FEDVDSd.jpg"}] },
{ title:"Post 90", epCount:1, categories:["english","classic"], img:"https://imglink.cc/cdn/gxoIrSDGZG.jpg", views:"4.689 Total views", episodes:[{title:"Video",date:"2000",duration:"1:33:00",thumbnail:"https://imglink.cc/cdn/cdQ6b8eNr7.jpg"}] },
{ title:"Post 91", epCount:1, categories:["english","classic"], img:"https://imglink.cc/cdn/grsX9Wou3s.jpg", views:"5,756 Total views", episodes:[{title:"Video",date:"2000",duration:"1:25:00",thumbnail:"https://imglink.cc/cdn/5DsTsthbno.jpg"}] },
{ title:"Post 92", epCount:1, categories:["english","classic"], img:"https://imglink.cc/cdn/B6-Be0aeJr.jpg", views:"5,468 Total views", episodes:[{title:"Video",date:"2000",duration:"1:33:00",thumbnail:"https://imglink.cc/cdn/CXkRatlM_s.jpg"}] },
{ title:"Post 99", epCount:1, categories:["english","classic"], img:"https://imglink.cc/cdn/3x_6HbAYpJ.jpg", views:"4,747 Total views", episodes:[{title:"Video",date:"1999",duration:"1:31:00",thumbnail:"https://imglink.cc/cdn/4Yd8f2oYKF.jpg"}] },
{ title:"Post 100", epCount:1, categories:["english","classic"], img:"https://imglink.cc/cdn/rmAygt7ODy.jpg", views:"6,368 Total views", episodes:[{title:"Video",date:"1999",duration:"2:16:00",thumbnail:"https://imglink.cc/cdn/S4m-TJBIXW.jpg"}] },
{ title:"Post 101", epCount:1, categories:["english","classic"], img:"https://imglink.cc/cdn/qExtxAjy09.jpg", views:"5,757 Total views", episodes:[{title:"Video",date:"1999",duration:"2:15:00",thumbnail:"https://imglink.cc/cdn/g4pXAdfHxG.jpg"}] },
{ title:"Post 102", epCount:1, categories:["japanese"], img:"https://imglink.cc/cdn/CKZ7guenZi.jpg", views:"7,489 Total views", episodes:[{title:"Video",date:"2026",duration:"1:50:00",thumbnail:"https://imglink.cc/cdn/hPM0AkQftz.jpg"}] },
{ title:"Post 103", epCount:1, categories:["japanese"], img:"https://imglink.cc/cdn/UNO5RpHvH0.jpg", views:"5,479 Total views", episodes:[{title:"Video",date:"2015",duration:"1:25:00",thumbnail:"https://imglink.cc/cdn/UNO5RpHvH0.jpg"}] },
{ title:"Post 104", epCount:1, categories:["japanese"], img:"https://imglink.cc/cdn/6aDyFNWdpm.jpg", views:"5,479 Total views", episodes:[{title:"Video",date:"2026",duration:"2:10:00",thumbnail:"https://imglink.cc/cdn/KTvQwTlf35.jpg"}] },
{ title:"Post 105", epCount:1, categories:["japanese"], img:"https://imglink.cc/cdn/WsplDICT7V.jpg", views:"3,132 Total views", episodes:[{title:"Video",date:"2006",duration:"1:40:00",thumbnail:"https://imglink.cc/cdn/SO2eSAVjD-.jpg"}] },
{ title:"Post 106", epCount:1, categories:["japanese"], img:"https://imglink.cc/cdn/1lb7pLR0Mu.jpg", views:"4,966 Total views", episodes:[{title:"Video",date:"2026",duration:"2:10:00",thumbnail:"https://imglink.cc/cdn/vzCaMue4zv.jpg"}] },
{ title:"Post 107", epCount:1, categories:["japanese"], img:"https://imglink.cc/cdn/8YpadRy3j1.jpg", views:"3,098 Total views", episodes:[{title:"Video",date:"2025",duration:"2:00:00",thumbnail:"https://imglink.cc/cdn/c5_yE3M13-.jpg"}] },
{ title:"Post 108", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/JKjId_Q6p7.jpg", views:"8,589 Total views", episodes:[{title:"Video",date:"2019",duration:"2:14:00",thumbnail:"https://imglink.cc/cdn/GirUMh--NF.jpg"}] },
{ title:"Post 109", epCount:1, categories:["english","italian"], img:"https://imglink.cc/cdn/A7O7R9Zu4C.jpg", views:"5,479 Total views", episodes:[{title:"Video",date:"2023",duration:"1:14:00",thumbnail:"https://imglink.cc/cdn/wGJk-8U4cW.jpg"}] },
{ title:"Post 110", epCount:1, categories:["italian"], img:"https://imglink.cc/cdn/GBMUOnZkOQ.jpg", views:"3,853 Total views", episodes:[{title:"Video",date:"2020",duration:"1:20:00",thumbnail:"https://imglink.cc/cdn/CLxPIGJt3v.jpg"}] },
{ title:"Post 111", epCount:1, categories:["italian"], img:"https://imglink.cc/cdn/MN0bgLZ6Ut.jpg", views:"3,680 Total views", episodes:[{title:"Video",date:"2020",duration:"1:44:00",thumbnail:"https://imglink.cc/cdn/hJiL6Cwq_1.jpg"}] },
{ title:"Post 112", epCount:1, categories:["italian"], img:"https://imglink.cc/cdn/V_FcP6sU6W.jpg", views:"2,854 Total views", episodes:[{title:"Video",date:"2021",duration:"1:19:00",thumbnail:"https://imglink.cc/cdn/9s3IHbX7Lx.jpg"}] },
{ title:"Post 113", epCount:1, categories:["italian"], img:"https://imglink.cc/cdn/3ucTsSbV8J.jpg", views:"1,854 Total views", episodes:[{title:"Video",date:"2023",duration:"1:08:00",thumbnail:"https://imglink.cc/cdn/oS6goGtHGA.jpg"}] },
{ title:"Post 114", epCount:1, categories:["italian"], img:"https://imglink.cc/cdn/GeHaWtnEv6.jpg", views:"2,656 Total views", episodes:[{title:"Video",date:"2010",duration:"1:17:00",thumbnail:"https://imglink.cc/cdn/unHBTKSFK2.jpg"}] },
{ title:"Post 115", epCount:1, categories:["italian"], img:"https://imglink.cc/cdn/Gcn6ynRlH-.jpg", views:"2,088 Total views", episodes:[{title:"Video",date:"2010",duration:"1:25:00",thumbnail:"https://imglink.cc/cdn/VRhD0vUzsM.jpg"}] },
{ title:"Post 116", epCount:1, categories:["italian"], img:"https://imglink.cc/cdn/9K8DhdXzgu.jpg", views:"1,864 Total views", episodes:[{title:"Video",date:"2026",duration:"1:09:00",thumbnail:"https://imglink.cc/cdn/PWeTX1t1Fr.jpg"}] },
{ title:"Post 117", epCount:1, categories:["italian"], img:"https://imglink.cc/cdn/p8E2x1W8aY.jpg", views:"3,756 Total views", episodes:[{title:"Video",date:"2025",duration:"1:29:00",thumbnail:"https://imglink.cc/cdn/Mnuwh1qAGl.jpg"}] },
{ title:"Post 118", epCount:1, categories:["italian"], img:"https://imglink.cc/cdn/hCwbgNkscA.jpg", views:"3,756 Total views", episodes:[{title:"Video",date:"2016",duration:"3:15:00",thumbnail:"https://imglink.cc/cdn/WYhHAzV69g.jpg"}] },
{ title:"Post 119", epCount:1, categories:["russian"], img:"https://imglink.cc/cdn/_2vDp3I5t3.jpg", views:"4,576 Total views", episodes:[{title:"Video",date:"2021",duration:"1:59:00",thumbnail:"https://imglink.cc/cdn/9mb6o_qAFp.jpg"}] },
{ title:"Post 120", epCount:1, categories:["russian"], img:"https://imglink.cc/cdn/qlxoYp08Q0.jpg", views:"5,863 Total views", episodes:[{title:"Video",date:"2011",duration:"1:31:00",thumbnail:"https://imglink.cc/cdn/Q1N8arYkNV.jpg"}] },
{ title:"Post 121", epCount:1, categories:["russian"], img:"https://imglink.cc/cdn/LpOLdXKi9G.jpg", views:"3,687 Total views", episodes:[{title:"Video",date:"2009",duration:"1:45:00",thumbnail:"https://imglink.cc/cdn/KA2llgSBM-.jpg"}] },
{ title:"Post 122", epCount:1, categories:["russian"], img:"https://imglink.cc/cdn/4YbEQ6x8Kv.jpg", views:"2,680 Total views", episodes:[{title:"Video",date:"2009",duration:"1:25:00",thumbnail:"https://imglink.cc/cdn/g1HN5M3cmw.jpg"}] },
{ title:"Post 123", epCount:1, categories:["russian"], img:"https://imglink.cc/cdn/p_YgCjYkxd.jpg", views:"3,690 Total views", episodes:[{title:"Video",date:"2014",duration:"1:31:00",thumbnail:"https://imglink.cc/cdn/wHJ1leiLc0.jpg"}] },
{ title:"Post 124", epCount:1, categories:["russian"], img:"https://imglink.cc/cdn/3q7q9-RPTp.jpg", views:"4,908 Total views", episodes:[{title:"Video",date:"2017",duration:"2:02:00",thumbnail:"https://imglink.cc/cdn/xrEm-FCzuq.jpg"}] },
{ title:"Post 125", epCount:1, categories:["russian"], img:"https://imglink.cc/cdn/Za2Str19NI.jpg", views:"2,798 Total views", episodes:[{title:"Video",date:"2021",duration:"1:54:00",thumbnail:"https://imglink.cc/cdn/N-gZbxxV8h.jpg"}] },
{ title:"Post 126", epCount:1, categories:["russian"], img:"https://imglink.cc/cdn/ovmbwbHhdp.jpg", views:"5,368 Total views", episodes:[{title:"Video",date:"2014",duration:"2:38:00",thumbnail:"https://imglink.cc/cdn/2gzF4UJDnP.jpg"}] },
{ title:"Post 127", epCount:1, categories:["russian"], img:"https://imglink.cc/cdn/51imIR1uAH.jpg", views:"3,578 Total views", episodes:[{title:"Video",date:"2014",duration:"1:51:00",thumbnail:"https://imglink.cc/cdn/ABb4xr0UnR.jpg"}] },
{ title:"Post 128", epCount:1, categories:["russian"], img:"https://imglink.cc/cdn/_zUpAIocgB.jpg", views:"3,578 Total views", episodes:[{title:"Video",date:"2021",duration:"1:42:00",thumbnail:"https://imglink.cc/cdn/fhj254b6fu.jpg"}] },
{ title:"Post 129", epCount:1, categories:["spanish"], img:"https://imglink.cc/cdn/HMu_NFR-Ws.jpg", views:"3,776 Total views", episodes:[{title:"Video",date:"2019",duration:"1:34:00",thumbnail:"https://imglink.cc/cdn/W3S1owVnIc.jpg"}] },
{ title:"Post 130", epCount:1, categories:["spanish"], img:"https://imglink.cc/cdn/Ig_kYn4lIr.jpg", views:"5,863 Total views", episodes:[{title:"Video",date:"2011",duration:"1:51:00",thumbnail:"https://imglink.cc/cdn/DE2U-zGnfv.jpg"}] },
{ title:"Post 131", epCount:1, categories:["spanish"], img:"https://imglink.cc/cdn/xFB8IbJUsz.jpg", views:"3,697 Total views", episodes:[{title:"Video",date:"2009",duration:"1:13:00",thumbnail:"https://imglink.cc/cdn/KRx7EMevAS.jpg"}] },
{ title:"Post 132", epCount:1, categories:["spanish"], img:"https://imglink.cc/cdn/v8t8IR5xVU.jpg", views:"3,656 Total views", episodes:[{title:"Video",date:"2016",duration:"1:21:00",thumbnail:"https://imglink.cc/cdn/dmZjNzrlei.jpg"}] },
{ title:"Post 133", epCount:1, categories:["spanish"], img:"https://imglink.cc/cdn/BexPyDJlct.jpg", views:"3,000 Total views", episodes:[{title:"Video",date:"2014",duration:"2:31:00",thumbnail:"https://imglink.cc/cdn/qcBzUxZkHV.jpg"}] },
{ title:"Post 134", epCount:1, categories:["spanish"], img:"https://imglink.cc/cdn/d2PsNr33tR.jpg", views:"4,908 Total views", episodes:[{title:"Video",date:"2015",duration:"2:02:00",thumbnail:"https://imglink.cc/cdn/SR5aiOnn6X.jpg"}] },
{ title:"Post 135", epCount:1, categories:["spanish"], img:"https://imglink.cc/cdn/vOOKjtx9WH.jpg", views:"2,798 Total views", episodes:[{title:"Video",date:"2014",duration:"1:54:00",thumbnail:"https://imglink.cc/cdn/2gzF4UJDnP.jpg"}] },
{ title:"Post 136", epCount:1, categories:["spanish"], img:"https://imglink.cc/cdn/vpRB2iN_uz.jpg", views:"5,368 Total views", episodes:[{title:"Video",date:"2014",duration:"2:38:00",thumbnail:"https://imglink.cc/cdn/vlU_RK01AU.jpg"}] },
{ title:"Post 137", epCount:1, categories:["spanish"], img:"https://imglink.cc/cdn/wIDaudTDSB.jpg", views:"3,578 Total views", episodes:[{title:"Video",date:"2016",duration:"1:51:00",thumbnail:"https://imglink.cc/cdn/qybui-YQvb.jpg"}] },
{ title:"Post 138", epCount:1, categories:["spanish"], img:"https://imglink.cc/cdn/twqasaXJIw.jpg", views:"3,578 Total views", episodes:[{title:"Video",date:"2014",duration:"1:44:00",thumbnail:"https://imglink.cc/cdn/1Dlwl4T7Kz.jpg"}] },
{ title:"Post 139", epCount:1, categories:["spanish"], img:"https://imglink.cc/cdn/cD7Qps79Gw.jpg", views:"4,576 Total views", episodes:[{title:"Video",date:"2011",duration:"1:34:00",thumbnail:"https://imglink.cc/cdn/-QTlcfBb0A.jpg"}] },
{ title:"Post 140", epCount:1, categories:["spanish"], img:"https://imglink.cc/cdn/j_wfvk0IzC.jpg", views:"5,863 Total views", episodes:[{title:"Video",date:"2018",duration:"1:11:00",thumbnail:"https://imglink.cc/cdn/rvPYEb7pjg.jpg"}] },
{ title:"Post 141", epCount:1, categories:["spanish"], img:"https://imglink.cc/cdn/2RSbKK4kVb.jpg", views:"3,687 Total views", episodes:[{title:"Video",date:"2019",duration:"1:45:00",thumbnail:"https://imglink.cc/cdn/7FrKrLsNA2.jpg"}] },
{ title:"Post 142", epCount:1, categories:["spanish"], img:"https://imglink.cc/cdn/7ZNcKnolmm.jpg", views:"2,680 Total views", episodes:[{title:"Video",date:"2015",duration:"1:55:00",thumbnail:"https://imglink.cc/cdn/gC7DAxBMdo.jpg"}] },
{ title:"Post 143", epCount:1, categories:["spanish"], img:"https://imglink.cc/cdn/B3VOQe7aAC.jpg", views:"3,690 Total views", episodes:[{title:"Video",date:"2014",duration:"1:43:00",thumbnail:"https://imglink.cc/cdn/VMv8QVt3Zv.jpg"}] },
{ title:"Post 144", epCount:1, categories:["spanish"], img:"https://imglink.cc/cdn/aX3yQ5eDtc.jpg", views:"4,908 Total views", episodes:[{title:"Video",date:"2017",duration:"2:12:00",thumbnail:"https://imglink.cc/cdn/kbEnjjTRD3.jpg"}] },
{ title:"Post 145", epCount:1, categories:["spanish"], img:"https://imglink.cc/cdn/6yzk21HSVs.jpg", views:"2,798 Total views", episodes:[{title:"Video",date:"213",duration:"1:50:00",thumbnail:"https://imglink.cc/cdn/GfU3UnwM0Z.jpg"}] },
{ title:"Post 146", epCount:1, categories:["spanish"], img:"https://imglink.cc/cdn/AktT1jWKzn.jpg", views:"5,368 Total views", episodes:[{title:"Video",date:"2014",duration:"2:06:00",thumbnail:"https://imglink.cc/cdn/d2ajCfw_AB.jpg"}] },
{ title:"Post 147", epCount:1, categories:["spanish"], img:"https://imglink.cc/cdn/h7rbxDjCSH.jpg", views:"3,578 Total views", episodes:[{title:"Video",date:"2016",duration:"1:23:00",thumbnail:"https://imglink.cc/cdn/5dTEFAdaSV.jpg"}] },
{ title:"Post 148", epCount:1, categories:["spanish"], img:"https://imglink.cc/cdn/3nUyusvSk_.jpg", views:"3,578 Total views", episodes:[{title:"Video",date:"2011",duration:"1:56:00",thumbnail:"https://imglink.cc/cdn/xO7GGw1EQk.jpg"}] },
{ title:"Post 149", epCount:1, categories:["spanish"], img:"https://imglink.cc/cdn/SNg-yRCGIb.jpg", views:"3,578 Total views", episodes:[{title:"Video",date:"2013",duration:"1:42:00",thumbnail:"https://imglink.cc/cdn/HAOWS30upv.jpg"}] },
{ title:"Post 150", epCount:1, categories:["spanish"], img:"https://imglink.cc/cdn/rwPtDvZZEP.jpg", views:"3,578 Total views", episodes:[{title:"Video",date:"2015",duration:"1:19:00",thumbnail:"https://imglink.cc/cdn/qFlc0B-IEk.jpg"}] },
{ title:"Post 151", epCount:1, categories:["french"], img:"https://imglink.cc/cdn/YVrCHkIQOW.jpg", views:"2,251 Total views", episodes:[{title:"Video",date:"2018",duration:"1:24:00",thumbnail:"https://imglink.cc/cdn/KCVoMgpbDg.jpg"}] },
{ title:"Post 152", epCount:1, categories:["french"], img:"https://imglink.cc/cdn/vmNRs6LESn.jpg", views:"1,522 Total views", episodes:[{title:"Video",date:"2020",duration:"1:41:00",thumbnail:"https://imglink.cc/cdn/PJ2mbE5S5w.jpg"}] },
{ title:"Post 153", epCount:1, categories:["french"], img:"https://imglink.cc/cdn/xbwLbMKynw.jpg", views:"2,857 Total views", episodes:[{title:"Video",date:"2021",duration:"2:13:00",thumbnail:"https://imglink.cc/cdn/TCCkoMMCRA.jpg"}] },
{ title:"Post 154", epCount:1, categories:["french"], img:"https://imglink.cc/cdn/lSpUGAAg_l.jpg", views:"1,556 Total views", episodes:[{title:"Video",date:"2019",duration:"1:51:00",thumbnail:"https://imglink.cc/cdn/SZotyMhfss.jpg"}] },
{ title:"Post 155", epCount:1, categories:["french"], img:"https://imglink.cc/cdn/GIzRZ4AQnw.jpg", views:"1,800 Total views", episodes:[{title:"Video",date:"2018",duration:"2:02:00",thumbnail:"https://imglink.cc/cdn/Vl2aCfG8e0.jpg"}] },
{ title:"Post 156", epCount:1, categories:["french"], img:"https://imglink.cc/cdn/-sIqmC5Yqo.jpg", views:"2,808 Total views", episodes:[{title:"Video",date:"2020",duration:"1:52:00",thumbnail:"https://imglink.cc/cdn/65dpDQiB6O.jpg"}] },
{ title:"Post 157", epCount:1, categories:["french"], img:"https://imglink.cc/cdn/7IuJ2GTUB0.jpg", views:"1,508 Total views", episodes:[{title:"Video",date:"2018",duration:"1:49:00",thumbnail:"https://imglink.cc/cdn/4UmKCP4B4f.jpg"}] },
{ title:"Post 158", epCount:1, categories:["french"], img:"https://imglink.cc/cdn/HM94Rfgei7.jpg", views:"2,868 Total views", episodes:[{title:"Video",date:"2021",duration:"2:14:00",thumbnail:"https://imglink.cc/cdn/iXcA3Wpxrl.jpg"}] },
{ title:"Post 159", epCount:1, categories:["french"], img:"https://imglink.cc/cdn/AryafJl17M.jpg", views:"1,808 Total views", episodes:[{title:"Video",date:"2017",duration:"1:14:00",thumbnail:"https://imglink.cc/cdn/9eN2Q0SdLS.jpg"}] },
{ title:"Post 160", epCount:1, categories:["french"], img:"https://imglink.cc/cdn/flfxBVPdvY.jpg", views:"1,942 Total views", episodes:[{title:"Video",date:"2021",duration:"1:50:00",thumbnail:"https://imglink.cc/cdn/vCAjViwmkF.jpg"}] },
{ title:"Post 161", epCount:1, categories:["french"], img:"https://imglink.cc/cdn/Qz-fLW-2bf.jpg", views:"1,754 Total views", episodes:[{title:"Video",date:"2022",duration:"1:34:00",thumbnail:"https://imglink.cc/cdn/Z7QLolOig8.jpg"}] },
{ title:"Post 162", epCount:1, categories:["french"], img:"https://imglink.cc/cdn/yP-PfmizLw.jpg", views:"1,658 Total views", episodes:[{title:"Video",date:"2019",duration:"2:11:00",thumbnail:"https://imglink.cc/cdn/FzEes8GC3Y.jpg"}] },
{ title:"Post 163", epCount:1, categories:["japanese"], img:"https://imglink.cc/cdn/ktDT8ucbra.jpg", views:"3,636 Total views", episodes:[{title:"Video",date:"2025",duration:"2:00:00",thumbnail:"https://imglink.cc/cdn/cKnVkFJzRP.jpg"}] },
{ title:"Post 164", epCount:1, categories:["japanese"], img:"https://imglink.cc/cdn/Zq0l1J_Wjf.jpg", views:"4,965 Total views", episodes:[{title:"Video",date:"2026",duration:"2:00:00",thumbnail:"https://imglink.cc/cdn/iWbB3mPYc_.jpg"}] },
{ title:"Post 165", epCount:1, categories:["japanese"], img:"https://imglink.cc/cdn/QxHnByKdM6.jpg", views:"5,899 Total views", episodes:[{title:"Video",date:"2026",duration:"3:00:00",thumbnail:"https://imglink.cc/cdn/JOnPJkYD3q.jpg"}] },
{ title:"Post 167", epCount:1, categories:["japanese"], img:"https://imglink.cc/cdn/HaMQwErzhn.jpg", views:"1,689 Total views", episodes:[{title:"Video",date:"2010",duration:"1:40:00",thumbnail:"https://imglink.cc/cdn/IMI5lCJTYe.jpg"}] },
{ title:"Post 168", epCount:1, categories:["japanese"], img:"https://imglink.cc/cdn/TcZ_yqlifA.jpg", views:"4,212 Total views", episodes:[{title:"Video",date:"2026",duration:"3:00:00",thumbnail:"https://imglink.cc/cdn/8yFMkiigRm.jpg"}] },
{ title:"Post 169", epCount:1, categories:["japanese"], img:"https://imglink.cc/cdn/lFY86_uxzN.jpg", views:"3,792 Total views", episodes:[{title:"Video",date:"2026",duration:"2:53:00",thumbnail:"https://imglink.cc/cdn/RxoZl-wE9m.jpg"}] },
{ title:"Post 170", epCount:1, categories:["japanese"], img:"https://imglink.cc/cdn/ots1KrR8R_.jpg", views:"3,012 Total views", episodes:[{title:"Video",date:"2026",duration:"2:31:00",thumbnail:"https://imglink.cc/cdn/EepKNGk3e6.jpg"}] },
{ title:"Post 171", epCount:1, categories:["japanese"], img:"https://imglink.cc/cdn/g_OcpBgoWW.jpg", views:"2,122 Total views", episodes:[{title:"Video",date:"2026",duration:"2:05:00",thumbnail:"https://imglink.cc/cdn/zEyyqcDdF-.jpg"}] },
{ title:"Post 172", epCount:1, categories:["japanese"], img:"https://imglink.cc/cdn/mByOLnqhNq.jpg", views:"1,533 Total views", episodes:[{title:"Video",date:"2022",duration:"2:41:00",thumbnail:"https://imglink.cc/cdn/3CMJUfEJXL.jpg"}] },
{ title:"Post 173", epCount:1, categories:["japanese"], img:"https://imglink.cc/cdn/-UenKewOjU.jpg", views:"2,568 Total views", episodes:[{title:"Video",date:"2019",duration:"2:00:00",thumbnail:"https://imglink.cc/cdn/nupQxrdJDr.jpg"}] },
{ title:"Post 174", epCount:1, categories:["japanese"], img:"https://imglink.cc/cdn/jW2htlJcDC.jpg", views:"1,789 Total views", episodes:[{title:"Video",date:"2022",duration:"2:31:00",thumbnail:"https://imglink.cc/cdn/PFV6kcUWk_.jpg"}] },
{ title:"Post 175", epCount:1, categories:["japanese"], img:"https://imglink.cc/cdn/VvFaM75dIk.jpg", views:"1,071 Total views", episodes:[{title:"Video",date:"2017",duration:"1:57:00",thumbnail:"https://imglink.cc/cdn/AHG8GnPaOp.jpg"}] },
{ title:"Post 176", epCount:1, categories:["japanese"], img:"https://imglink.cc/cdn/a1vfObDk2k.jpg", views:"2,221 Total views", episodes:[{title:"Video",date:"2021",duration:"1:42:00",thumbnail:"https://imglink.cc/cdn/RlKzHAC6-c.jpg"}] },
{ title:"Post 178", epCount:1, categories:["japanese"], img:"https://imglink.cc/cdn/RDR7c633AN.jpg", views:"2,132 Total views", episodes:[{title:"Video",date:"2019",duration:"2:01:00",thumbnail:"https://imglink.cc/cdn/LQMuejHdcG.jpg"}] },
{ title:"Post 179", epCount:1, categories:["japanese"], img:"https://imglink.cc/cdn/gpO7tv58Ou.jpg", views:"1,322 Total views", episodes:[{title:"Video",date:"2025",duration:"2:20:00",thumbnail:"https://imglink.cc/cdn/SGRrz8t90Z.jpg"}] },
{ title:"Post 180", epCount:1, categories:["japanese"], img:"https://imglink.cc/cdn/V18Uj9nJU3.jpg", views:"2,324 Total views", episodes:[{title:"Video",date:"2026",duration:"2:09:00",thumbnail:"https://imglink.cc/cdn/BhMGxexBLG.jpg"}] },
{ title:"Post 181", epCount:1, categories:["japanese"], img:"https://imglink.cc/cdn/lEFmLRw9rr.jpg", views:"3,679 Total views", episodes:[{title:"Video",date:"2026",duration:"2:25:00",thumbnail:"https://imglink.cc/cdn/okGaVbjy-K.jpg"}] },
{ title:"Post 182", epCount:1, categories:["japanese"], img:"https://imglink.cc/cdn/_bc9ig1i3u.jpg", views:"1,566 Total views", episodes:[{title:"Video",date:"2024",duration:"1:59:00",thumbnail:"https://imglink.cc/cdn/X7OYcJ9PqM.jpg"}] },
{ title:"Post 183", epCount:1, categories:["japanese"], img:"https://imglink.cc/cdn/NQ6pY3XIF0.jpg", views:"2,666 Total views", episodes:[{title:"Video",date:"2026",duration:"2:47:00",thumbnail:"https://imglink.cc/cdn/8Mux7YkEob.jpg"}] },
{ title:"Post 184", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/9Q3muMGAvp.jpg", views:"8,421 Total views", episodes:[{title:"Video",date:"2017",duration:"2:39:00",thumbnail:"https://imglink.cc/cdn/wHn9tufm0R.jpg"}] },
{ title:"Post 185", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/stfQU-Dtuu.jpg", views:"7,637 Total views", episodes:[{title:"Video",date:"2015",duration:"2:21:00",thumbnail:"https://imglink.cc/cdn/a4A4-6AsWy.jpg"}] },
{ title:"Post 186", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/gGgcQOIhNA.jpg", views:"6,315 Total views", episodes:[{title:"Video",date:"2017",duration:"2:22:00",thumbnail:"https://imglink.cc/cdn/1SHe7vktrc.jpg"}] },
{ title:"Post 187", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/bkZML0KZl3.jpg", views:"4,797 Total views", episodes:[{title:"Video",date:"2019",duration:"2:42:00",thumbnail:"https://imglink.cc/cdn/wnUcNVBzKR.jpg"}] },
{ title:"Post 188", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/58cwAr7YFj.jpg", views:"3,687 Total views", episodes:[{title:"Video",date:"2015",duration:"2:56:00",thumbnail:"https://imglink.cc/cdn/rkP4bhFNf6.jpg"}] },
{ title:"Post 189", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/XfzY1ryVeb.jpg", views:"2,786 Total views", episodes:[{title:"Video",date:"2016",duration:"2:08:00",thumbnail:"https://imglink.cc/cdn/_Hjo_jGQDS.jpg"}] },
{ title:"Post 190", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/DJiRZS22gw.jpg", views:"4,796 Total views", episodes:[{title:"Video",date:"2018",duration:"3:43:00",thumbnail:"https://imglink.cc/cdn/esjOnWfJ4Z.jpg"}] },
{ title:"Post 191", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/CfUel1z-Ew.jpg", views:"3,908 Total views", episodes:[{title:"Video",date:"2012",duration:"3:43:00",thumbnail:"https://imglink.cc/cdn/pEJ3jbvjMX.jpg"}] },
{ title:"Post 192", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/1tB9OARkEa.jpg", views:"4,099 Total views", episodes:[{title:"Video",date:"2022",duration:"2:23:00",thumbnail:"https://imglink.cc/cdn/G06lhJ4Qwx.jpg"}] },
{ title:"Post 193", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/2o2_bd9aLq.jpg", views:"4,046 Total views", episodes:[{title:"Video",date:"2015",duration:"2:53:00",thumbnail:"https://imglink.cc/cdn/-u4HdRpl_8.jpg"}] },
{ title:"Post 194", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/FxZJSapEpg.jpg", views:"5,698 Total views", episodes:[{title:"Video",date:"2013",duration:"2:49:00",thumbnail:"https://imglink.cc/cdn/91w_kBZ6Vo.jpg"}] },
{ title:"Post 195", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/mYwysqVE-y.jpg", views:"4,898 Total views", episodes:[{title:"Video",date:"2016",duration:"3:25:00",thumbnail:"https://imglink.cc/cdn/Oj8Ej3EK_C.jpg"}] },
{ title:"Post 196", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/PrXduYCn-u.jpg", views:"2,864 Total views", episodes:[{title:"Video",date:"2018",duration:"2:45:00",thumbnail:"https://imglink.cc/cdn/rrbmryrfUj.jpg"}] },
{ title:"Post 197", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/4Ol3THfFzN.jpg", views:"3,745 Total views", episodes:[{title:"Video",date:"2025",duration:"2:37:00",thumbnail:"https://imglink.cc/cdn/HK8ink97I4.jpg"}] },
{ title:"Post 198", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/SbA-bg_rwA.jpg", views:"2,764 Total views", episodes:[{title:"Video",date:"2026",duration:"1:59:00",thumbnail:"https://imglink.cc/cdn/dTfGV3XRrw.jpg"}] },
{ title:"Post 199", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/WixDnpQ0vk.jpg", views:"3,754 Total views", episodes:[{title:"Video",date:"2015",duration:"2:24:00",thumbnail:"https://imglink.cc/cdn/t_E7gttF8S.jpg"}] },
{ title:"Post 200", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/baPu3Giy2U.jpg", views:"2,684 Total views", episodes:[{title:"Video",date:"2023",duration:"1:35:00",thumbnail:"https://imglink.cc/cdn/nk6i3nd8nD.jpg"}] },
{ title:"Post 201", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/zbN8JoEF5h.jpg", views:"3,746 Total views", episodes:[{title:"Video",date:"2020",duration:"2:41:00",thumbnail:"https://imglink.cc/cdn/NYIFtjcq2w.jpg"}] },
{ title:"Post 202", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/u0XKdYdsOQ.jpg", views:"4,854 Total views", episodes:[{title:"Video",date:"2025",duration:"2:34:00",thumbnail:"https://imglink.cc/cdn/bd0lJGb-xv.jpg"}] },
{ title:"Post 203", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/JtQbLidW60.jpg", views:"2,794 Total views", episodes:[{title:"Video",date:"2024",duration:"1:58:00",thumbnail:"https://imglink.cc/cdn/AiE-z50lBv.jpg"}] },
{ title:"Post 204", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/dkk-n_gYRy.jpg", views:"3,745 Total views", episodes:[{title:"Video",date:"2026",duration:"2:45:00",thumbnail:"https://imglink.cc/cdn/4-IT6Nv-1Z.jpg"}] },

];

// Uses each episode's own real data (thumbnail/date/duration) directly when the
// stored `episodes` array already has one entry per episode. Only falls back to
// synthetic generation (reusing a single template) for legacy entries that still
// have just one stored episode object despite epCount being higher.
function generateEpisodes(game) {
    if (game._episodesCache) return game._episodesCache;
    const count = Math.max(1, game.epCount || (game.episodes ? game.episodes.length : 1));

    if (game.episodes && game.episodes.length >= count) {
        game._episodesCache = game.episodes.slice(0, count).map(function(ep, i) {
            return {
                title: ep.title || ('Episode ' + (i + 1)),
                date: ep.date || '',
                duration: formatDuration(ep.duration || ''),
                thumbnail: ep.thumbnail || game.img
            };
        });
        return game._episodesCache;
    }

    const template = (game.episodes && game.episodes[0]) ? game.episodes[0] : {};
    const parsedDate = template.date ? new Date(template.date) : null;
    const hasValidDate = parsedDate && !isNaN(parsedDate.getTime());
    const list = [];
    for (let i = 0; i < count; i++) {
        const epNum = i + 1;
        let dateLabel = template.date || '';
        if (hasValidDate) {
            const d = new Date(parsedDate);
            d.setDate(d.getDate() - (count - epNum) * 7);
            dateLabel = d.toLocaleDateString('en-US', { month:'short', day:'numeric', year:'numeric' });
        }
        list.push({
            title: 'Episode ' + epNum,
            date: dateLabel,
            duration: formatDuration(template.duration || ''),
            thumbnail: template.thumbnail || game.img
        });
    }
    game._episodesCache = list;
    return list;
}

// Formats an episode date for the card badge ("2020-01-06" -> "Jan 6, 2020").
// Dates already written as text (e.g. "June 22, 2026") are shown as they are.
function formatCardDate(dateStr) {
    if (!dateStr) return '';
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
    if (!m) return dateStr;
    const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    return d.toLocaleDateString('en-US', { month:'short', day:'numeric', year:'numeric', timeZone:'UTC' });
}

// Builds one movie poster card. Clicking it navigates to watch.html for that movie.
function createMovieCard(game, index, targetContainer) {
    const card = document.createElement('div');
    card.className = 'app-card';
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', 'Open movie');
    card.onclick = function(){ window.location.href = 'watch.html?id=' + index; };
    card.onkeydown = function(e){ if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); window.location.href = 'watch.html?id=' + index; } };
    const duration = game.episodes[0] ? formatDuration(game.episodes[0].duration || '') : '';
    const views = game.views ? game.views.replace(' Total views', '') : '';
    const imgWrap = document.createElement('div');
    imgWrap.style.cssText = 'position:relative;width:100%;';
    const img = document.createElement('img');
    img.src = game.img;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.draggable = false;
    img.oncontextmenu = function(){ return false; };
    img.alt = (game.title || 'Movie') + ' poster';
    img.onerror = function(){ this.onerror = null; this.src = 'https://placehold.co/300x450/1A1A24/FF2D55?text=Movieog'; };
    imgWrap.appendChild(img);
    const hdBadge = document.createElement('span');
    hdBadge.className = 'hd-badge';
    hdBadge.textContent = 'FHD';
    imgWrap.appendChild(hdBadge);
    const cardDate = game.episodes[0] ? formatCardDate(game.episodes[0].date) : '';
    if (cardDate) {
        const dateBadge = document.createElement('span');
        dateBadge.className = 'ep-badge';
        dateBadge.textContent = cardDate;
        imgWrap.appendChild(dateBadge);
    }
    if (views) {
        const vBadge = document.createElement('span');
        vBadge.textContent = '👁 ' + views;
        vBadge.style.cssText = 'position:absolute;bottom:7px;left:7px;background:rgba(0,0,0,0.82);color:#fff;font-size:11px;font-weight:600;padding:2px 7px;border-radius:4px;pointer-events:none;';
        imgWrap.appendChild(vBadge);
    }
    if (duration) {
        const dBadge = document.createElement('span');
        dBadge.textContent = duration;
        dBadge.style.cssText = 'position:absolute;bottom:7px;right:7px;background:rgba(0,0,0,0.82);color:#fff;font-size:11px;font-weight:600;padding:2px 7px;border-radius:4px;pointer-events:none;';
        imgWrap.appendChild(dBadge);
    }
    card.appendChild(imgWrap);
    targetContainer.appendChild(card);
}

// Shared side-menu open/close (used on every page that includes the menu markup)
function openSideMenu() {
    const m = document.getElementById('sideMenu');
    const o = document.getElementById('sideMenuOverlay');
    if (m) m.classList.add('open');
    if (o) o.classList.add('open');
}
function closeSideMenu() {
    const m = document.getElementById('sideMenu');
    const o = document.getElementById('sideMenuOverlay');
    if (m) m.classList.remove('open');
    if (o) o.classList.remove('open');
}

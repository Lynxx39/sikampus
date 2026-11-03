(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))l(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const u of s.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&l(u)}).observe(document,{childList:!0,subtree:!0});function e(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function l(n){if(n.ep)return;n.ep=!0;const s=e(n);fetch(n.href,s)}})();function ba(a){if(!a)return"-";const t=new Date(a);return isNaN(t.getTime())?"-":t.toLocaleDateString("id-ID",{day:"numeric",month:"long",year:"numeric"})}function Aa(a){if(!a)return"-";const t=new Date(a);return isNaN(t.getTime())?"-":t.toLocaleDateString("id-ID",{day:"2-digit",month:"2-digit",year:"numeric"})}function R(a){return a?String(a).substring(0,5):"-"}function U(a){return a?String(a).split(" ").filter(Boolean).slice(0,2).map(t=>t[0].toUpperCase()).join(""):"?"}function Q(){return Date.now().toString(36)+Math.random().toString(36).substring(2,8)}const wa=[{min:85,huruf:"A",bobot:4},{min:80,huruf:"AB",bobot:3.5},{min:70,huruf:"B",bobot:3},{min:65,huruf:"BC",bobot:2.5},{min:55,huruf:"C",bobot:2},{min:40,huruf:"D",bobot:1},{min:0,huruf:"E",bobot:0}];function fa(a,t,e){const l=Math.max(0,Math.min(100,Number(a)||0)),n=Math.max(0,Math.min(100,Number(t)||0)),s=Math.max(0,Math.min(100,Number(e)||0));return Math.round((l*.3+n*.3+s*.4)*10)/10}function ga(a){const t=Number(a)||0;for(const e of wa)if(t>=e.min)return e;return wa[wa.length-1]}function Z(a){return{senin:"Senin",selasa:"Selasa",rabu:"Rabu",kamis:"Kamis",jumat:"Jumat",sabtu:"Sabtu"}[a]||a}function Ma(a){return{senin:1,selasa:2,rabu:3,kamis:4,jumat:5,sabtu:6}[a]||99}function xa(){return["minggu","senin","selasa","rabu","kamis","jumat","sabtu"][new Date().getDay()]}function ya(a,t,e,l){return!a||!t||!e||!l?!1:a<l&&t>e}function W(a){const t=["linear-gradient(135deg, #2563eb, #7c3aed)","linear-gradient(135deg, #0891b2, #2563eb)","linear-gradient(135deg, #7c3aed, #db2777)","linear-gradient(135deg, #16a34a, #0891b2)","linear-gradient(135deg, #ea580c, #dc2626)","linear-gradient(135deg, #0d9488, #2563eb)","linear-gradient(135deg, #7c3aed, #2563eb)","linear-gradient(135deg, #dc2626, #f59e0b)"];let e=0;const l=String(a||"");for(let n=0;n<l.length;n++)e=l.charCodeAt(n)+((e<<5)-e);return t[Math.abs(e)%t.length]}function ua(a,t=300){let e;return(...l)=>{clearTimeout(e),e=setTimeout(()=>a(...l),t)}}function g(a){if(a==null)return"";const t=document.createElement("div");return t.textContent=String(a),t.innerHTML}function Ba(a,t,e=800){var o;if(!a)return;const l=0,n=performance.now(),s=((o=a==null?void 0:a.dataset)==null?void 0:o.float)==="true"||String(t).includes(".");function u(f){const k=f-n,m=Math.min(k/e,1),$=1-Math.pow(1-m,3),c=l+(t-l)*$;a&&(a.textContent=s?c.toFixed(2):Math.floor(c)),m<1&&requestAnimationFrame(u)}requestAnimationFrame(u)}const Oa=new Set(["__proto__","constructor","prototype"]);function ca(a){if(!a||typeof a!="object")return a;if(Array.isArray(a))return a.map(ca);const t={};for(const[e,l]of Object.entries(a))Oa.has(e)||(t[e]=l&&typeof l=="object"?ca(l):l);return t}function ka(a,t=255){if(a==null)return"";let e=String(a);e=e.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g,"");try{e=e.normalize("NFKC")}catch{}return e.trim().slice(0,t)}function Za(a,t=30){if(!a||typeof a!="string")return!1;const e=a.trim();return e.length===0||e.length>t?!1:/^[A-Za-z0-9_\-./]+$/.test(e)}function Va(a){if(!a||typeof a!="string")return!1;const t=a.trim();return t.length>100?!1:/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/.test(t)}function Ga(a,t=0,e=100,l=0){const n=Number(a);return isNaN(n)||!Number.isFinite(n)?l:n<t?t:n>e?e:n}function Ua(a,t=0,e=100,l=0){const n=parseInt(a,10);return isNaN(n)||!Number.isFinite(n)?l:n<t?t:n>e?e:n}function Wa(a){return!a||typeof a!="string"?!1:/^([01]\d|2[0-3]):[0-5]\d$/.test(a.trim())}function Ka(a){if(!a||typeof a!="string")return{detected:!1};const t=[{type:"SQL Injection",regex:/(?:'|\b)(?:union\s+select|select\s+.*?\s+from|insert\s+into|delete\s+from|drop\s+table|update\s+.*?\s+set|or\s+['"\d\w]+\s*=\s*['"\d\w]+|--|;|\/\*)/i},{type:"Template/Variable Injection",regex:/\$\{[^}]*\}|\{\{[^}]*\}\}|__proto__|process\.env|require\(|eval\(/i},{type:"Cross-Site Scripting (XSS)",regex:/<script\b|<\/script>|javascript:|onerror\s*=|onload\s*=|onclick\s*=/i}];for(const e of t)if(e.regex.test(a))return{detected:!0,type:e.type};return{detected:!1}}function aa(a,t){const e=[],l={};for(const[n,s]of Object.entries(a)){let u=t[n];if(s.required&&(u==null||u==="")){e.push(`${s.label||n} wajib diisi.`);continue}if(u==null||u===""){l[n]=s.default!==void 0?s.default:s.type==="number"?null:"";continue}if(s.type==="string"){const o=ka(u,s.maxLength||255);if(s.identifier&&!Za(o,s.maxLength||30)&&e.push(`${s.label||n} hanya boleh memuat huruf, angka, tanda strip, atau titik.`),s.noInjection){const f=Ka(o);f.detected&&e.push(`${s.label||n} mengandung karakter/pola tidak aman (${f.type}).`)}l[n]=o}else if(s.type==="email"){const o=ka(u,100);o&&!Va(o)&&e.push(`Format email '${o}' tidak valid.`),l[n]=o}else if(s.type==="number"){const o=s.min!==void 0?s.min:-1/0,f=s.max!==void 0?s.max:1/0,k=s.integer?Ua(u,o,f,s.default||o):Ga(u,o,f,s.default||o);l[n]=k}else s.type==="enum"?s.allowed&&!s.allowed.includes(u)?(e.push(`${s.label||n} harus salah satu dari: ${s.allowed.join(", ")}.`),l[n]=s.default||s.allowed[0]):l[n]=u:s.type==="time"?(Wa(u)||e.push(`Format jam '${u}' tidak valid (gunakan format HH:MM, contoh: 08:00).`),l[n]=ka(u,5)):l[n]=u}return{valid:e.length===0,errors:e,data:ca(l)}}const Ya="sikampus_";function X(a){return Ya+a}function V(a){try{const t=localStorage.getItem(X(a));if(!t)return[];const e=JSON.parse(t);return Array.isArray(e)?e:[]}catch{return[]}}function q(a,t){try{localStorage.setItem(X(a),JSON.stringify(Array.isArray(t)?t:[]))}catch(e){console.error(e)}}function Qa(a,t){return t&&V(a).find(e=>String(e.id)===String(t))||null}function Xa(a,t){const e=V(a),l=ca(t);return l.id=l.id||Q(),e.push(l),q(a,e),l}function ae(a,t,e){if(!t||!e)return null;const l=V(a),n=l.findIndex(u=>String(u.id)===String(t));if(n===-1)return null;const s=ca(e);return l[n]={...l[n],...s},q(a,l),l[n]}function ee(a,t){if(!t)return;const e=V(a).filter(l=>String(l.id)!==String(t));q(a,e)}function te(a,t){if(typeof t!="function")return;const e=V(a).filter(l=>!t(l));q(a,e)}function se(a,t="id"){const e={};for(const l of V(a))l&&l[t]!==void 0&&(e[l[t]]=l);return e}const i={getAll:V,getById:Qa,create:Xa,update:ae,remove:ee,removeWhere:te,toMap:se,getCurrentUser(){try{const a=localStorage.getItem(X("current_user"));if(!a)return null;const t=JSON.parse(a);return typeof t=="object"&&t!==null&&!Array.isArray(t)?t:null}catch{return null}},setCurrentUser(a){try{localStorage.setItem(X("current_user"),JSON.stringify(a))}catch(t){console.error(t)}},clearCurrentUser(){try{localStorage.removeItem(X("current_user"))}catch(a){console.error(a)}},login(a,t){const l=V("users").find(n=>n.email===a&&n.password===t);if(l){const{password:n,...s}=l;return this.setCurrentUser(s),s}return null},getActiveSemester(){return V("semester").find(a=>!!a.is_active)||null},isSeeded(){return localStorage.getItem(X("seeded"))==="true"},markSeeded(){localStorage.setItem(X("seeded"),"true")}};function ie(){if(i.isSeeded())return;q("fakultas",[{id:"fak-1",kode:"FT",nama:"Fakultas Teknik"},{id:"fak-2",kode:"FEB",nama:"Fakultas Ekonomi & Bisnis"}]);const t=[{id:"prodi-1",kode:"TI",nama:"Teknik Informatika",jenjang:"S1",fakultas_id:"fak-1"},{id:"prodi-2",kode:"SI",nama:"Sistem Informasi",jenjang:"S1",fakultas_id:"fak-1"},{id:"prodi-3",kode:"MJ",nama:"Manajemen",jenjang:"S1",fakultas_id:"fak-2"},{id:"prodi-4",kode:"AK",nama:"Akuntansi",jenjang:"S1",fakultas_id:"fak-2"}];q("prodi",t),q("semester",[{id:"sem-1",kode:"2023/2024-2",nama:"Genap 2023/2024",tanggal_mulai:"2024-02-01",tanggal_selesai:"2024-07-31",is_active:!1},{id:"sem-2",kode:"2024/2025-1",nama:"Ganjil 2024/2025",tanggal_mulai:"2024-09-01",tanggal_selesai:"2025-01-31",is_active:!0},{id:"sem-3",kode:"2024/2025-2",nama:"Genap 2024/2025",tanggal_mulai:"2025-02-01",tanggal_selesai:"2025-07-31",is_active:!1}]);const l=[{name:"Dr. Budi Santoso, M.Kom.",nidn:"0301018001",prodi_id:"prodi-1",jabatan:"Lektor Kepala",pendidikan:"S3",keahlian:"Kecerdasan Buatan",jk:"L"},{name:"Dr. Siti Aminah, M.T.",nidn:"0415028502",prodi_id:"prodi-1",jabatan:"Lektor",pendidikan:"S3",keahlian:"Jaringan Komputer",jk:"P"},{name:"Rudi Hermawan, M.Kom.",nidn:"0522039003",prodi_id:"prodi-2",jabatan:"Asisten Ahli",pendidikan:"S2",keahlian:"Basis Data",jk:"L"},{name:"Dr. Dewi Lestari, M.Si.",nidn:"0610027804",prodi_id:"prodi-2",jabatan:"Lektor Kepala",pendidikan:"S3",keahlian:"Sistem Informasi",jk:"P"},{name:"Prof. Ahmad Fauzi, Ph.D.",nidn:"0708017205",prodi_id:"prodi-3",jabatan:"Guru Besar",pendidikan:"S3",keahlian:"Manajemen Strategis",jk:"L"},{name:"Rina Wulandari, M.M.",nidn:"0814038806",prodi_id:"prodi-3",jabatan:"Asisten Ahli",pendidikan:"S2",keahlian:"Pemasaran Digital",jk:"P"},{name:"Dr. Hendra Wijaya, M.Ak.",nidn:"0921028107",prodi_id:"prodi-4",jabatan:"Lektor",pendidikan:"S3",keahlian:"Akuntansi Keuangan",jk:"L"},{name:"Fitri Handayani, M.Ak.",nidn:"1003039208",prodi_id:"prodi-4",jabatan:"Asisten Ahli",pendidikan:"S2",keahlian:"Audit & Perpajakan",jk:"P"}],n=[],s=[];n.push({id:"user-admin",email:"admin@sikampus.ac.id",password:"admin123",role:"admin",full_name:"Administrator Sistem",created_at:"2024-01-01T00:00:00Z"}),l.forEach((p,h)=>{const d=`user-dosen-${h+1}`,r=`dosen-${h+1}`;n.push({id:d,email:`dosen${h+1}@sikampus.ac.id`,password:"dosen123",role:"dosen",full_name:p.name,created_at:"2024-01-01T00:00:00Z"}),s.push({id:r,user_id:d,nidn:p.nidn,nip:`19${80+h}0${h+1}01200${h}03100${h+1}`,prodi_id:p.prodi_id,jabatan_fungsional:p.jabatan,jenis_kelamin:p.jk,pendidikan_terakhir:p.pendidikan,bidang_keahlian:p.keahlian,no_hp:`08${12e8+h*11111111}`})});const u=[{name:"Andi Pratama",jk:"L"},{name:"Bella Safitri",jk:"P"},{name:"Cahyo Wibowo",jk:"L"},{name:"Dina Maharani",jk:"P"},{name:"Eko Saputra",jk:"L"},{name:"Farah Azzahra",jk:"P"},{name:"Gilang Ramadhan",jk:"L"},{name:"Hana Puspita",jk:"P"},{name:"Irfan Hakim",jk:"L"},{name:"Jasmine Putri",jk:"P"},{name:"Kevin Anggara",jk:"L"},{name:"Lilis Suryani",jk:"P"},{name:"Muhammad Rizki",jk:"L"},{name:"Nadia Permata",jk:"P"},{name:"Oscar Firmansyah",jk:"L"},{name:"Putri Rahayu",jk:"P"},{name:"Qori Akbar",jk:"L"},{name:"Rani Widya",jk:"P"},{name:"Surya Dharma",jk:"L"},{name:"Tiara Kusuma",jk:"P"}],o=[],f=["prodi-1","prodi-2","prodi-3","prodi-4"],k=[2022,2023,2024];u.forEach((p,h)=>{const d=`user-mhs-${h+1}`,r=`mhs-${h+1}`,b=f[h%4],A=k[h%3],x=t.find(E=>E.id===b).kode,v=`${A}${x}${String(h+1).padStart(3,"0")}`;n.push({id:d,email:`${p.name.split(" ")[0].toLowerCase()}@student.sikampus.ac.id`,password:"mhs123",role:"mahasiswa",full_name:p.name,created_at:`${A}-08-15T00:00:00Z`}),o.push({id:r,user_id:d,nim:v,prodi_id:b,angkatan:A,status:h<18?"aktif":"cuti",jenis_kelamin:p.jk,tempat_lahir:["Jakarta","Bandung","Surabaya","Yogyakarta","Semarang"][h%5],tanggal_lahir:`${2e3+h%5}-${String(h%12+1).padStart(2,"0")}-${String(h%28+1).padStart(2,"0")}`,alamat:`Jl. Merdeka No. ${h+10}, ${["Jakarta","Bandung","Surabaya","Yogyakarta","Semarang"][h%5]}`,no_hp:`08${51e8+h*7777777}`})}),q("users",n),q("dosen",s),q("mahasiswa",o),q("mata_kuliah",[{id:"mk-1",kode:"TI101",nama:"Algoritma & Pemrograman",sks:3,semester_ke:1,prodi_id:"prodi-1",jenis:"wajib"},{id:"mk-2",kode:"TI201",nama:"Struktur Data",sks:3,semester_ke:3,prodi_id:"prodi-1",jenis:"wajib"},{id:"mk-3",kode:"TI301",nama:"Basis Data",sks:4,semester_ke:3,prodi_id:"prodi-1",jenis:"wajib"},{id:"mk-4",kode:"TI401",nama:"Kecerdasan Buatan",sks:3,semester_ke:5,prodi_id:"prodi-1",jenis:"pilihan"},{id:"mk-5",kode:"SI101",nama:"Pengantar Sistem Informasi",sks:3,semester_ke:1,prodi_id:"prodi-2",jenis:"wajib"},{id:"mk-6",kode:"SI201",nama:"Analisis & Perancangan SI",sks:4,semester_ke:3,prodi_id:"prodi-2",jenis:"wajib"},{id:"mk-7",kode:"SI301",nama:"Manajemen Proyek TI",sks:3,semester_ke:5,prodi_id:"prodi-2",jenis:"pilihan"},{id:"mk-8",kode:"MJ101",nama:"Pengantar Manajemen",sks:3,semester_ke:1,prodi_id:"prodi-3",jenis:"wajib"},{id:"mk-9",kode:"MJ201",nama:"Manajemen Pemasaran",sks:3,semester_ke:3,prodi_id:"prodi-3",jenis:"wajib"},{id:"mk-10",kode:"MJ301",nama:"Manajemen Strategis",sks:3,semester_ke:5,prodi_id:"prodi-3",jenis:"wajib"},{id:"mk-11",kode:"AK101",nama:"Pengantar Akuntansi",sks:4,semester_ke:1,prodi_id:"prodi-4",jenis:"wajib"},{id:"mk-12",kode:"AK201",nama:"Akuntansi Keuangan",sks:3,semester_ke:3,prodi_id:"prodi-4",jenis:"wajib"}]),q("jadwal",[{id:"jdw-1",mata_kuliah_id:"mk-1",dosen_id:"dosen-1",semester_id:"sem-2",kelas:"A",hari:"senin",jam_mulai:"08:00",jam_selesai:"10:30",ruangan:"Lab 301",kapasitas:35},{id:"jdw-2",mata_kuliah_id:"mk-2",dosen_id:"dosen-1",semester_id:"sem-2",kelas:"A",hari:"rabu",jam_mulai:"08:00",jam_selesai:"10:30",ruangan:"R. 201",kapasitas:40},{id:"jdw-3",mata_kuliah_id:"mk-3",dosen_id:"dosen-2",semester_id:"sem-2",kelas:"A",hari:"selasa",jam_mulai:"10:00",jam_selesai:"12:30",ruangan:"Lab 302",kapasitas:35},{id:"jdw-4",mata_kuliah_id:"mk-4",dosen_id:"dosen-1",semester_id:"sem-2",kelas:"A",hari:"kamis",jam_mulai:"13:00",jam_selesai:"15:30",ruangan:"R. 205",kapasitas:30},{id:"jdw-5",mata_kuliah_id:"mk-5",dosen_id:"dosen-3",semester_id:"sem-2",kelas:"A",hari:"senin",jam_mulai:"13:00",jam_selesai:"15:30",ruangan:"R. 101",kapasitas:40},{id:"jdw-6",mata_kuliah_id:"mk-6",dosen_id:"dosen-4",semester_id:"sem-2",kelas:"A",hari:"selasa",jam_mulai:"08:00",jam_selesai:"11:00",ruangan:"R. 102",kapasitas:35},{id:"jdw-7",mata_kuliah_id:"mk-7",dosen_id:"dosen-3",semester_id:"sem-2",kelas:"A",hari:"kamis",jam_mulai:"08:00",jam_selesai:"10:30",ruangan:"R. 103",kapasitas:30},{id:"jdw-8",mata_kuliah_id:"mk-8",dosen_id:"dosen-5",semester_id:"sem-2",kelas:"A",hari:"rabu",jam_mulai:"10:00",jam_selesai:"12:30",ruangan:"R. 401",kapasitas:45},{id:"jdw-9",mata_kuliah_id:"mk-9",dosen_id:"dosen-6",semester_id:"sem-2",kelas:"A",hari:"jumat",jam_mulai:"08:00",jam_selesai:"10:30",ruangan:"R. 402",kapasitas:40},{id:"jdw-10",mata_kuliah_id:"mk-10",dosen_id:"dosen-5",semester_id:"sem-2",kelas:"A",hari:"senin",jam_mulai:"10:00",jam_selesai:"12:30",ruangan:"R. 403",kapasitas:35},{id:"jdw-11",mata_kuliah_id:"mk-11",dosen_id:"dosen-7",semester_id:"sem-2",kelas:"A",hari:"selasa",jam_mulai:"13:00",jam_selesai:"16:00",ruangan:"R. 501",kapasitas:40},{id:"jdw-12",mata_kuliah_id:"mk-12",dosen_id:"dosen-8",semester_id:"sem-2",kelas:"A",hari:"kamis",jam_mulai:"10:00",jam_selesai:"12:30",ruangan:"R. 502",kapasitas:35},{id:"jdw-13",mata_kuliah_id:"mk-1",dosen_id:"dosen-1",semester_id:"sem-1",kelas:"A",hari:"senin",jam_mulai:"08:00",jam_selesai:"10:30",ruangan:"Lab 301",kapasitas:35},{id:"jdw-14",mata_kuliah_id:"mk-5",dosen_id:"dosen-3",semester_id:"sem-1",kelas:"A",hari:"rabu",jam_mulai:"13:00",jam_selesai:"15:30",ruangan:"R. 101",kapasitas:40},{id:"jdw-15",mata_kuliah_id:"mk-8",dosen_id:"dosen-5",semester_id:"sem-1",kelas:"A",hari:"jumat",jam_mulai:"08:00",jam_selesai:"10:30",ruangan:"R. 401",kapasitas:45}]);const c=[];for(let p=0;p<5;p++){const h=`mhs-${p*4+1}`;["jdw-1","jdw-2","jdw-3"].forEach(d=>{c.push({id:Q(),mahasiswa_id:h,jadwal_id:d,semester_id:"sem-2",status:"disetujui",created_at:"2024-08-20T00:00:00Z"})})}for(let p=0;p<5;p++){const h=`mhs-${p*4+2}`;["jdw-5","jdw-6"].forEach(d=>{c.push({id:Q(),mahasiswa_id:h,jadwal_id:d,semester_id:"sem-2",status:"disetujui",created_at:"2024-08-20T00:00:00Z"})})}for(let p=0;p<5;p++){const h=`mhs-${p*4+3}`;["jdw-8","jdw-9"].forEach(d=>{c.push({id:Q(),mahasiswa_id:h,jadwal_id:d,semester_id:"sem-2",status:"disetujui",created_at:"2024-08-20T00:00:00Z"})})}for(let p=0;p<5;p++){const h=`mhs-${p*4+4}`;["jdw-11","jdw-12"].forEach(d=>{c.push({id:Q(),mahasiswa_id:h,jadwal_id:d,semester_id:"sem-2",status:"disetujui",created_at:"2024-08-20T00:00:00Z"})})}q("krs",c);const j=[];for(let p=0;p<5;p++){const h=`mhs-${p*4+1}`,d=[[85,78,90],[72,80,75]];["jdw-13"].forEach((r,b)=>{const A=d[b]||d[0],x=fa(A[0],A[1],A[2]),v=ga(x);j.push({id:Q(),mahasiswa_id:h,jadwal_id:r,tugas:A[0],uts:A[1],uas:A[2],nilai_akhir:Math.round(x*100)/100,huruf:v.huruf,bobot:v.bobot})})}q("nilai",j);const w=[];for(let p=0;p<5;p++){const h=`mhs-${p*4+1}`;for(let d=1;d<=8;d++){const r=["hadir","hadir","hadir","izin","hadir","sakit","hadir","hadir"];w.push({id:Q(),jadwal_id:"jdw-1",mahasiswa_id:h,pertemuan_ke:d,tanggal:`2024-09-${String(d*7).padStart(2,"0")}`,status:r[(p+d)%r.length]})}}q("presensi",w),q("pengumuman",[{id:"peng-1",judul:"Pendaftaran KRS Semester Ganjil 2024/2025",konten:`Kepada seluruh mahasiswa, pendaftaran KRS untuk semester Ganjil 2024/2025 telah dibuka. Silakan mengisi KRS melalui sistem SiKampus paling lambat tanggal 30 September 2024.

Pastikan berkonsultasi dengan dosen pembimbing akademik sebelum mengambil mata kuliah.

Batas maksimal SKS:
- IPK ≥ 3.00: 24 SKS
- IPK 2.50-2.99: 21 SKS
- IPK < 2.50: 18 SKS`,kategori:"akademik",is_pinned:!0,created_by:"user-admin",created_at:"2024-08-15T08:00:00Z"},{id:"peng-2",judul:"UTS Semester Ganjil 2024/2025",konten:`Ujian Tengah Semester (UTS) akan dilaksanakan pada tanggal 21-31 Oktober 2024. Jadwal lengkap dapat dilihat di menu Jadwal.

Mahasiswa wajib membawa Kartu Ujian dan KTM saat ujian.`,kategori:"akademik",is_pinned:!1,created_by:"user-admin",created_at:"2024-10-01T08:00:00Z"},{id:"peng-3",judul:"Workshop AI & Machine Learning",konten:`Fakultas Teknik mengadakan Workshop AI & Machine Learning pada:

Tanggal: 15 November 2024
Waktu: 09:00-16:00 WIB
Tempat: Aula Kampus

Pembicara: Prof. Ahmad Fauzi, Ph.D.

Pendaftaran gratis untuk mahasiswa aktif. Kuota terbatas 100 peserta.`,kategori:"kemahasiswaan",is_pinned:!1,created_by:"user-admin",created_at:"2024-10-10T10:00:00Z"}]),i.markSeeded(),console.log("[SiKampus] Demo data seeded successfully")}function ne(a,t){return i.login(a,t)}function Da(){i.clearCurrentUser(),window.location.hash="#/login"}function F(){const a=i.getCurrentUser();if(!a||!a.id)return null;const t=i.getById("users",a.id);return t?{...a,id:t.id,role:t.role,email:t.email,full_name:t.full_name}:(i.clearCurrentUser(),null)}function _a(){return F()!==null}function Pa(){var a;return((a=F())==null?void 0:a.role)||null}function D(...a){return a.includes(Pa())}const _={academicCrest:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="none">
    <path d="M128 32C180 32 216 46 216 88C216 160 174 206 128 228C82 206 40 160 40 88C40 46 76 32 128 32Z" fill="#0F172A" stroke="#F59E0B" stroke-width="8" stroke-linejoin="round"/>
    <path d="M128 46C168 46 200 58 200 90C200 148 166 188 128 208C90 188 56 148 56 90C56 58 88 46 128 46Z" stroke="#FDE047" stroke-width="2" stroke-dasharray="5 3" opacity="0.6"/>
    <path d="M128 50L130.8 56.6L138 57.2L132.5 61.8L134.2 69L128 65.2L121.8 69L123.5 61.8L118 57.2L125.2 56.6Z" fill="#FDE047"/>
    <path d="M102 58L104.2 63.3L110 63.8L105.6 67.5L107 73.2L102 70.2L97 73.2L98.4 67.5L94 63.8L99.8 63.3Z" fill="#F59E0B"/>
    <path d="M154 58L156.2 63.3L162 63.8L157.6 67.5L159 73.2L154 70.2L149 73.2L150.4 67.5L146 63.8L151.8 63.3Z" fill="#F59E0B"/>
    <path d="M66 96H82V146H66Z" fill="#1E293B" stroke="#F59E0B" stroke-width="2"/>
    <path d="M63 93H85V97H63Z" fill="#FDE047"/>
    <path d="M63 145H85V149H63Z" fill="#FDE047"/>
    <path d="M174 96H190V146H174Z" fill="#1E293B" stroke="#F59E0B" stroke-width="2"/>
    <path d="M171 93H193V97H171Z" fill="#FDE047"/>
    <path d="M171 145H193V149H171Z" fill="#FDE047"/>
    <path d="M128 68C119 80 114 90 116 101C118 109 124 113 128 113C132 113 138 109 140 101C142 90 137 80 128 68Z" fill="#EF4444"/>
    <path d="M128 75C121 84 118 92 120 100C121 106 125 109 128 109C131 109 135 106 136 100C138 92 135 84 128 75Z" fill="#F59E0B"/>
    <path d="M128 84C124 90 123 95 124 99C125 103 127 105 128 105C129 105 131 103 132 99C133 95 132 90 128 84Z" fill="#FDE047"/>
    <path d="M119 109H137L132 122H124L119 109Z" fill="#F59E0B"/>
    <path d="M124 122H132V136H124Z" fill="#D97706"/>
    <path d="M128 136C116 130 94 130 78 134C75.8 134.5 74 136.5 74 139V171C74 173.8 76.5 175.8 79.2 175C94 171 115 172 128 179V136Z" fill="#FFFFFF"/>
    <path d="M128 136C140 130 162 130 178 134C180.2 134.5 182 136.5 182 139V171C182 173.8 179.5 175.8 176.8 175C162 171 141 172 128 179V136Z" fill="#F1F5F9"/>
    <path d="M126 136H130V181H126Z" fill="#D97706"/>
    <line x1="86" y1="145" x2="116" y2="142" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="86" y1="153" x2="116" y2="150" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="86" y1="161" x2="112" y2="159" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="140" y1="142" x2="170" y2="145" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="140" y1="150" x2="170" y2="153" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="140" y1="159" x2="166" y2="161" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M80 188L128 181L176 188L166 200L128 193L90 200L80 188Z" fill="#D97706" stroke="#F59E0B" stroke-width="1.5"/>
    <circle cx="128" cy="187" r="3" fill="#FFFFFF"/>
  </svg>`,dashboard:'<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>',users:'<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',userGraduate:'<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/><path d="M6 6h10"/><path d="M6 10h7"/></svg>',briefcase:'<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><path d="M12 12v.01"/></svg>',book:'<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/></svg>',calendar:'<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>',clipboard:'<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/></svg>',award:'<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/></svg>',checkSquare:'<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 12 2 2 4-4"/></svg>',megaphone:'<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 18-5v12L3 13v-2z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',logout:'<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>',search:'<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>',edit:'<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>',x:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',chevronLeft:'<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',chevronRight:'<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',bell:'<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',menu:'<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>',pin:'<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',alertCircle:'<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>',trendingUp:'<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>',home:'<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',folderOpen:'<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/></svg>',shieldCheck:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',mapPin:'<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',school:'<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 22v-4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v4"/><path d="M18 10h4l-10-8-10 8h4"/><path d="M18 22V10"/><path d="M6 22V10"/><path d="M4 22h16"/></svg>',sparkles:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>'},Ea={success:_.check,error:_.alertCircle,warning:_.alertCircle,info:_.alertCircle};let na=null;function le(){return na||(na=document.getElementById("toast-root"),na&&(na.className="toast-container")),na}function pa(a,t,e="",l=3500){const n=le();if(!n)return;const s=document.createElement("div");s.className=`toast ${a}`,s.innerHTML=`
    <div class="toast-icon">${Ea[a]||Ea.info}</div>
    <div class="toast-content">
      <div class="toast-title">${g(t)}</div>
      ${e?`<div class="toast-message">${g(e)}</div>`:""}
    </div>
  `,n.appendChild(s),s.addEventListener("click",()=>La(s)),setTimeout(()=>La(s),l)}function La(a){a.classList.add("exiting"),setTimeout(()=>a.remove(),200)}const y={success:(a,t)=>pa("success",a,t),error:(a,t)=>pa("error",a,t),warning:(a,t)=>pa("warning",a,t),info:(a,t)=>pa("info",a,t)},Ca={};let $a=null;function J(a,t,e=null){Ca[a]={handler:t,allowedRoles:e}}function de(a){$a=a}function sa(a){window.location.hash="#"+a}function re(){const a=window.location.hash.slice(1)||"/login";return a.startsWith("/")?a:"/"+a}async function Ia(){const a=re();if(a!=="/login"&&!_a()){sa("/login");return}if(a==="/login"&&_a()){sa("/dashboard");return}const t=Ca[a];if(!t){_a()?sa("/dashboard"):sa("/login");return}const e=Pa();if(t.allowedRoles&&(!e||!t.allowedRoles.includes(e))){y.error("Akses Dibatasi",`Peran '${e||"Tamu"}' tidak memiliki izin mengakses modul ini.`),sa("/dashboard");return}const l=document.getElementById("app");if(a==="/login"){l.innerHTML="";const n=await t.handler();l.innerHTML=n.html,n.init&&n.init()}else{$a&&$a(l,a);const n=document.getElementById("page-content");if(n){const s=await t.handler();n.innerHTML=s.html,s.init&&s.init()}}}function oe(){window.addEventListener("hashchange",Ia),Ia()}function ce(){const a=[{section:"Menu Utama"},{path:"/dashboard",label:"Dashboard",icon:_.dashboard,roles:["admin","dosen","mahasiswa"]}];return D("admin")&&a.push({section:"Manajemen"},{path:"/mahasiswa",label:"Mahasiswa",icon:_.userGraduate,roles:["admin"]},{path:"/dosen",label:"Dosen",icon:_.briefcase,roles:["admin"]},{path:"/matkul",label:"Mata Kuliah",icon:_.book,roles:["admin"]},{path:"/semester",label:"Semester",icon:_.folderOpen,roles:["admin"]}),a.push({section:"Akademik"},{path:"/jadwal",label:"Jadwal Kuliah",icon:_.calendar,roles:["admin","dosen","mahasiswa"]}),a.push({path:"/krs",label:"KRS",icon:_.clipboard,roles:["admin","dosen","mahasiswa"]}),a.push({path:"/nilai",label:"Nilai",icon:_.award,roles:["admin","dosen","mahasiswa"]},{path:"/presensi",label:"Presensi",icon:_.checkSquare,roles:["admin","dosen","mahasiswa"]}),a.push({section:"Lainnya"},{path:"/pengumuman",label:"Pengumuman",icon:_.megaphone,roles:["admin","dosen","mahasiswa"]},{path:"/profil",label:"Profil Saya",icon:_.user,roles:["admin","dosen","mahasiswa"]}),a}function ue(a){const t=F();if(!t)return"";const e=ce(),l=U(t.full_name),n=W(t.full_name);let s="";for(const u of e){if(u.section){s+=`<div class="sidebar-section-label">${u.section}</div>`;continue}if(!u.roles.includes(t.role))continue;const o=a===u.path;s+=`
      <a class="sidebar-link${o?" active":""}" data-route="${u.path}" href="#${u.path}">
        ${u.icon}
        <span>${u.label}</span>
      </a>
    `}return`
    <aside class="sidebar" id="sidebar">
      <div class="sidebar-brand">
        <div class="sidebar-brand-icon">
          ${_.academicCrest}
        </div>
        <div>
          <div class="sidebar-brand-text">SiKampus</div>
          <div class="sidebar-brand-sub">Univ. Nusantara</div>
        </div>
      </div>

      <nav class="sidebar-nav">
        ${s}
      </nav>

      <div class="sidebar-footer">
        <div class="sidebar-user">
          <div class="sidebar-avatar" style="background: ${n}">${l}</div>
          <div class="sidebar-user-info">
            <div class="sidebar-user-name">${g(t.full_name)}</div>
            <div class="sidebar-user-role">${g(t.role)}</div>
          </div>
        </div>
        <a class="sidebar-link" id="sidebar-logout" style="margin-top: 8px; color: #ef4444;">
          ${_.logout}
          <span>Keluar</span>
        </a>
      </div>
    </aside>
  `}function me(){const a=document.getElementById("sidebar-logout");a&&a.addEventListener("click",t=>{t.preventDefault(),Da()})}const pe={"/dashboard":"Dashboard","/mahasiswa":"Mahasiswa","/dosen":"Dosen","/matkul":"Mata Kuliah","/jadwal":"Jadwal Kuliah","/krs":"KRS","/nilai":"Nilai","/presensi":"Presensi","/semester":"Semester","/pengumuman":"Pengumuman","/profil":"Profil"};function he(a){const t=F();if(!t)return"";const e=pe[a]||"SiKampus",l=U(t.full_name),n=W(t.full_name);return`
    <header class="topbar">
      <div class="topbar-left">
        <button class="topbar-hamburger" id="topbar-hamburger">
          ${_.menu}
        </button>
        <nav class="breadcrumb">
          <a class="breadcrumb-item" href="#/dashboard">${_.home}</a>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-item active">${e}</span>
        </nav>
      </div>
      <div class="topbar-right">
        <div class="topbar-semester-pill">
          <span class="topbar-semester-dot"></span>
          <span>Semester Ganjil 2024/2025</span>
        </div>
        <button class="topbar-btn" title="Pemberitahuan Sistem">
          ${_.bell}
          <span class="notification-dot"></span>
        </button>
        <div class="topbar-avatar" style="background: ${n}" title="${g(t.full_name)} (${g(t.role)})">
          ${l}
        </div>
        <button class="topbar-btn" id="topbar-logout-btn" title="Keluar / Logout" style="color: #ef4444;">
          ${_.logout}
        </button>
      </div>
    </header>
  `}function ve(){const a=document.getElementById("topbar-hamburger"),t=document.getElementById("sidebar"),e=document.getElementById("sidebar-overlay");a&&t&&a.addEventListener("click",()=>{t.classList.toggle("open"),e==null||e.classList.toggle("open")}),e&&e.addEventListener("click",()=>{t==null||t.classList.remove("open"),e.classList.remove("open")});const l=document.getElementById("topbar-logout-btn");l&&l.addEventListener("click",n=>{n.preventDefault(),Da()})}let ha=0,va=0;async function fe(){return{html:`
    <div class="login-layout">
      <div class="login-card animate-scale-in">
        <!-- University Crest Header -->
        <div class="login-header">
          <div class="login-crest-badge">
            <div class="login-crest-inner">
              ${_.academicCrest}
            </div>
          </div>
          <div class="login-institution-tag">UNIVERSITAS NUSANTARA</div>
          <h1 class="login-brand-title">SiKampus</h1>
          <p class="login-subtitle">Sistem Informasi Akademik & Manajemen Terpadu</p>
        </div>

        <div id="login-error" class="login-error hidden"></div>

        <!-- Role Quick Switcher (Executive Campus Presets) -->
        <div class="login-role-selector">
          <div class="login-role-label">PILIH PROFIL DEMO CEPAT</div>
          <div class="login-role-grid">
            <button type="button" class="login-role-chip active" data-email="admin@sikampus.ac.id" data-pass="admin123">
              <span class="role-chip-icon">${_.shieldCheck}</span>
              <div class="role-chip-text">
                <span class="role-chip-name">Administrator</span>
                <span class="role-chip-id">Superuser</span>
              </div>
            </button>
            <button type="button" class="login-role-chip" data-email="dosen1@sikampus.ac.id" data-pass="dosen123">
              <span class="role-chip-icon">${_.briefcase}</span>
              <div class="role-chip-text">
                <span class="role-chip-name">Dosen</span>
                <span class="role-chip-id">NIDN Aktif</span>
              </div>
            </button>
            <button type="button" class="login-role-chip" data-email="andi@student.sikampus.ac.id" data-pass="mhs123">
              <span class="role-chip-icon">${_.userGraduate}</span>
              <div class="role-chip-text">
                <span class="role-chip-name">Mahasiswa</span>
                <span class="role-chip-id">NIM Aktif</span>
              </div>
            </button>
          </div>
        </div>

        <!-- Login Form -->
        <form id="login-form" class="login-form">
          <div class="form-group">
            <label class="form-label" for="login-email">Alamat Email / NIM / NIDN</label>
            <div class="input-with-icon">
              <span class="input-icon">${_.user}</span>
              <input class="form-control" type="email" id="login-email" value="admin@sikampus.ac.id" placeholder="nama@sikampus.ac.id" required autocomplete="username" />
            </div>
          </div>
          <div class="form-group">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:var(--space-1);">
              <label class="form-label" for="login-password" style="margin-bottom:0;">Kata Sandi</label>
              <a href="javascript:void(0)" class="text-tertiary" style="font-size:11px;" title="Hubungi BAAK jika lupa kata sandi">Lupa sandi?</a>
            </div>
            <div class="input-with-icon">
              <span class="input-icon">${_.award}</span>
              <input class="form-control" type="password" id="login-password" value="admin123" placeholder="••••••••" required autocomplete="current-password" />
            </div>
          </div>
          <button type="submit" class="btn btn-primary login-btn" id="login-submit">
            Masuk ke Portal Akademik
          </button>
        </form>

        <div class="login-footer-meta">
          <span>Terakreditasi Unggul BAN-PT</span>
          <span style="opacity:0.4;">•</span>
          <span>Keamanan Terenkripsi</span>
        </div>
      </div>
    </div>
  `,init(){const t=document.getElementById("login-form"),e=document.getElementById("login-email"),l=document.getElementById("login-password"),n=document.getElementById("login-error"),s=document.querySelectorAll(".login-role-chip");s.forEach(u=>{u.addEventListener("click",()=>{s.forEach(o=>o.classList.remove("active")),u.classList.add("active"),e.value=u.dataset.email,l.value=u.dataset.pass,n.classList.add("hidden")})}),t.addEventListener("submit",u=>{u.preventDefault(),n.classList.add("hidden");const o=Date.now();if(o<va){const c=Math.ceil((va-o)/1e3);n.innerHTML=`${_.alertCircle} <span>Terlalu banyak percobaan gagal. Akses dikunci selama ${c} detik.</span>`,n.classList.remove("hidden");return}const f=ka(e.value,100),k=l.value;if(!f||!k){n.innerHTML=`${_.alertCircle} <span>Email dan kata sandi harus diisi.</span>`,n.classList.remove("hidden");return}const m=Ka(f);if(m.detected){n.innerHTML=`${_.alertCircle} <span>Karakter atau pola tidak aman terdeteksi (${m.type}).</span>`,n.classList.remove("hidden");return}ne(f,k)?(ha=0,va=0,sa("/dashboard")):(ha++,ha>=5?(va=Date.now()+3e4,n.innerHTML=`${_.alertCircle} <span>Terlalu banyak percobaan gagal. Akses dikunci sementara selama 30 detik.</span>`):n.innerHTML=`${_.alertCircle} <span>Kredensial tidak valid. Silakan periksa kembali (${ha}/5).</span>`,n.classList.remove("hidden"),l.value="",l.focus())})}}}function ge(){const a=i.getAll("mahasiswa"),t=i.getAll("dosen"),e=i.getAll("mata_kuliah"),l=i.getAll("prodi");i.getActiveSemester();const n=i.getAll("pengumuman").sort((c,j)=>new Date(j.created_at)-new Date(c.created_at)).slice(0,3),s=a.filter(c=>c.status==="aktif").length,u=t.length>0?Math.round(s/t.length):0,o={};l.forEach(c=>{o[c.id]={nama:c.nama,kode:c.kode,count:0}}),a.forEach(c=>{o[c.prodi_id]&&o[c.prodi_id].count++});const f=Object.values(o),k=Math.max(...f.map(c=>c.count),1);let m=f.map(c=>{const j=Math.round(c.count/(a.length||1)*100);return`
      <div class="prodi-stat-row">
        <div class="prodi-stat-header">
          <span class="prodi-stat-title">${g(c.nama)} (${g(c.kode)})</span>
          <span class="prodi-stat-count"><strong>${c.count}</strong> mahasiswa <span class="text-tertiary">(${j}%)</span></span>
        </div>
        <div class="prodi-stat-track">
          <div class="prodi-stat-fill" style="width: ${c.count/k*100}%"></div>
        </div>
      </div>
    `}).join(""),$=n.map(c=>`
    <div class="notice-card ${c.is_pinned?"pinned":""}">
      <div class="notice-header">
        <span class="eyebrow-tag">${g(c.kategori)}</span>
        ${c.is_pinned?`<span class="badge badge-primary">${_.pin} Disematkan</span>`:""}
        <span class="notice-date">${ba(c.created_at)}</span>
      </div>
      <div class="notice-title">${g(c.judul)}</div>
      <div class="notice-body">${g(c.konten.substring(0,130))}...</div>
    </div>
  `).join("");return`
    <!-- Academic Hero Banner -->
    <div class="campus-hero-banner animate-fade-in-up">
      <div class="hero-crest-backdrop">
        ${_.academicCrest}
      </div>
      <div class="hero-content">
        <div class="hero-eyebrow">
          <span class="eyebrow-tag">KONSOL ADMINISTRASI UTAMA</span>
          <span class="hero-semester-badge">Semester Ganjil 2024/2025 • Aktif</span>
        </div>
        <h1 class="hero-title">Pusat Kendali Akademik Terpadu</h1>
        <p class="hero-subtitle">
          Universitas Nusantara — Monitoring real-time seluruh civitas akademika, perkuliahan, dan administrasi kampus.
        </p>
      </div>
    </div>

    <!-- Executive Bento Metric Grid -->
    <div class="stat-cards stagger-children mt-6">
      <div class="stat-card">
        <div class="stat-card-icon blue">${_.userGraduate}</div>
        <div class="stat-card-info">
          <div class="stat-card-label">Mahasiswa Terdaftar</div>
          <div class="stat-card-value" data-count="${a.length}">0</div>
          <span class="stat-card-trend up">${_.trendingUp} ${s} Berstatus Aktif</span>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-card-icon green">${_.briefcase}</div>
        <div class="stat-card-info">
          <div class="stat-card-label">Dosen Tetap</div>
          <div class="stat-card-value" data-count="${t.length}">0</div>
          <span class="stat-card-trend neutral">Rasio 1 : ${u} Mahasiswa</span>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-card-icon amber">${_.book}</div>
        <div class="stat-card-info">
          <div class="stat-card-label">Kurikulum & Matkul</div>
          <div class="stat-card-value" data-count="${e.length}">0</div>
          <span class="stat-card-trend up">${_.sparkles} Kurikulum Berbasis OBE</span>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-card-icon cyan">${_.school}</div>
        <div class="stat-card-info">
          <div class="stat-card-label">Program Studi</div>
          <div class="stat-card-value" data-count="${l.length}">0</div>
          <span class="stat-card-trend up">Akreditasi Unggul</span>
        </div>
      </div>
    </div>

    <!-- Bento Secondary Panels -->
    <div class="dashboard-grid mt-6">
      <div class="card bezel-card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Populasi Mahasiswa per Program Studi</h3>
            <p class="text-secondary" style="font-size:12px; margin-top:2px;">Sebaran pendaftaran aktif semester berjalan</p>
          </div>
          <span class="eyebrow-tag">TA 2024/2025</span>
        </div>
        <div class="prodi-stat-list">
          ${m}
        </div>
      </div>

      <div class="card bezel-card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Warta & Surat Edaran Kampus</h3>
            <p class="text-secondary" style="font-size:12px; margin-top:2px;">Informasi resmi dari BAAK dan Rektorat</p>
          </div>
          <a href="#/pengumuman" class="btn btn-sm btn-ghost">Lihat Semua</a>
        </div>
        <div class="notices-list">
          ${$||'<p class="text-secondary">Belum ada pengumuman resmi.</p>'}
        </div>
      </div>
    </div>
  `}function ke(){const a=F(),t=i.getAll("dosen").find(f=>f.user_id===a.id);if(!t)return"<p>Profil dosen tidak ditemukan.</p>";const e=xa(),l=i.getActiveSemester(),n=i.getAll("jadwal").filter(f=>f.dosen_id===t.id&&f.semester_id===(l==null?void 0:l.id)),s=n.filter(f=>f.hari===e).sort((f,k)=>f.jam_mulai.localeCompare(k.jam_mulai)),u=i.toMap("mata_kuliah");let o=s.map(f=>{const k=u[f.mata_kuliah_id];return`
      <div class="schedule-item">
        <div class="schedule-time-box">
          <span class="schedule-start">${R(f.jam_mulai)}</span>
          <span class="schedule-end">${R(f.jam_selesai)}</span>
        </div>
        <div class="schedule-info">
          <div class="schedule-name">${g((k==null?void 0:k.nama)||"-")} <span class="badge badge-primary">Kelas ${g(f.kelas||"-")}</span></div>
          <div class="schedule-detail">
            <span>${_.mapPin} ${g(f.ruangan||"-")}</span>
            <span>•</span>
            <span>${_.users} Kapasitas ${f.kapasitas} mhs</span>
          </div>
        </div>
      </div>
    `}).join("");return o||(o=`
      <div class="empty-schedule-card">
        ${_.calendar}
        <div style="font-weight:600; margin-top:8px;">Tidak ada agenda perkuliahan hari ini</div>
        <div class="text-secondary" style="font-size:12px;">Gunakan waktu ini untuk riset dan bimbingan akademik.</div>
      </div>
    `),`
    <div class="campus-hero-banner animate-fade-in-up">
      <div class="hero-crest-backdrop">${_.academicCrest}</div>
      <div class="hero-content">
        <div class="hero-eyebrow">
          <span class="eyebrow-tag">PORTAL DOSEN PENGAJAR</span>
          <span class="hero-semester-badge">NIDN: ${g(t.nidn)}</span>
        </div>
        <h1 class="hero-title">Selamat Berkarya, ${g(a.full_name)}</h1>
        <p class="hero-subtitle">
          Fakultas Teknik • Jabatan: ${g(t.jabatan_fungsional||"-")} • Bidang: ${g(t.bidang_keahlian||"Teknologi Informasi")}
        </p>
      </div>
    </div>

    <div class="stat-cards stagger-children mt-6">
      <div class="stat-card">
        <div class="stat-card-icon blue">${_.book}</div>
        <div class="stat-card-info">
          <div class="stat-card-label">Mata Kuliah Diampu</div>
          <div class="stat-card-value" data-count="${n.length}">0</div>
          <span class="stat-card-trend neutral">Semester ${g((l==null?void 0:l.nama)||"-")}</span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-card-icon green">${_.calendar}</div>
        <div class="stat-card-info">
          <div class="stat-card-label">Sesi Hari Ini (${Z(e)})</div>
          <div class="stat-card-value" data-count="${s.length}">0</div>
          <span class="stat-card-trend up">Sesuai Kalender Akademik</span>
        </div>
      </div>
    </div>

    <div class="dashboard-grid mt-6">
      <div class="card bezel-card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Jadwal Kuliah Hari Ini</h3>
            <p class="text-secondary" style="font-size:12px; margin-top:2px;">Daftar kelas tatap muka hari ${Z(e)}</p>
          </div>
          <span class="eyebrow-tag">HARI INI</span>
        </div>
        ${o}
      </div>

      <div class="card bezel-card">
        <div class="card-header">
          <h3 class="card-title">Profil Akademik Pendidik</h3>
        </div>
        <div class="profil-summary-box">
          <div class="profil-summary-row">
            <span class="text-secondary">NIDN / NIP</span>
            <strong>${t.nidn} / ${t.nip||"-"}</strong>
          </div>
          <div class="profil-summary-row">
            <span class="text-secondary">Pendidikan Terakhir</span>
            <strong>${t.pendidikan_terakhir||"S2"}</strong>
          </div>
          <div class="profil-summary-row">
            <span class="text-secondary">Status Kepegawaian</span>
            <span class="badge badge-success badge-dot">Dosen Tetap Aktif</span>
          </div>
        </div>
      </div>
    </div>
  `}function be(){const a=F(),t=i.getAll("mahasiswa").find(h=>h.user_id===a.id);if(!t)return"<p>Profil mahasiswa tidak ditemukan.</p>";const e=i.getActiveSemester(),l=i.toMap("prodi"),n=i.toMap("mata_kuliah"),s=i.toMap("jadwal"),u=i.getAll("krs").filter(h=>h.mahasiswa_id===t.id&&h.semester_id===(e==null?void 0:e.id)&&h.status==="disetujui"),o=u.reduce((h,d)=>{const r=s[d.jadwal_id],b=r?n[r.mata_kuliah_id]:null;return h+((b==null?void 0:b.sks)||0)},0),f=xa(),k=new Set(u.map(h=>h.jadwal_id)),m=i.getAll("jadwal").filter(h=>k.has(h.id)&&h.hari===f).sort((h,d)=>h.jam_mulai.localeCompare(d.jam_mulai));let $=m.map(h=>{const d=n[h.mata_kuliah_id];return`
      <div class="schedule-item">
        <div class="schedule-time-box">
          <span class="schedule-start">${R(h.jam_mulai)}</span>
          <span class="schedule-end">${R(h.jam_selesai)}</span>
        </div>
        <div class="schedule-info">
          <div class="schedule-name">${g((d==null?void 0:d.nama)||"-")} <span class="badge badge-primary">Kelas ${g(h.kelas||"-")}</span></div>
          <div class="schedule-detail">
            <span>${_.mapPin} ${g(h.ruangan||"-")}</span>
            <span>•</span>
            <span>${(d==null?void 0:d.sks)||3} SKS</span>
          </div>
        </div>
      </div>
    `}).join("");$||($=`
      <div class="empty-schedule-card">
        ${_.calendar}
        <div style="font-weight:600; margin-top:8px;">Tidak ada jadwal kuliah hari ${Z(f)}</div>
        <div class="text-secondary" style="font-size:12px;">Selamat belajar mandiri dan beristirahat!</div>
      </div>
    `);const c=i.getAll("nilai").filter(h=>h.mahasiswa_id===t.id&&h.huruf);let j=0,w=0;c.forEach(h=>{const d=s[h.jadwal_id],r=d?n[d.mata_kuliah_id]:null;r&&(j+=h.bobot*r.sks,w+=r.sks)});const I=w>0?j/w:0,p=l[t.prodi_id];return`
    <div class="campus-hero-banner animate-fade-in-up">
      <div class="hero-crest-backdrop">${_.academicCrest}</div>
      <div class="hero-content">
        <div class="hero-eyebrow">
          <span class="eyebrow-tag">PORTAL MAHASISWA</span>
          <span class="hero-semester-badge">NIM: ${g(t.nim)}</span>
        </div>
        <h1 class="hero-title">Halo, ${g(a.full_name)}</h1>
        <p class="hero-subtitle">
          ${g((p==null?void 0:p.nama)||"-")} • Angkatan ${g(String(t.angkatan))} • Status: <strong style="color:#10B981; text-transform:capitalize;">${g(t.status)}</strong>
        </p>
      </div>
    </div>

    <div class="stat-cards stagger-children mt-6">
      <div class="stat-card">
        <div class="stat-card-icon blue">${_.award}</div>
        <div class="stat-card-info">
          <div class="stat-card-label">Indeks Prestasi Kumulatif</div>
          <div class="stat-card-value" data-count="${I.toFixed(2)}" data-float="true">0</div>
          <span class="stat-card-trend up">${I>=3.5?"Predikat Pujian (Cum Laude)":"Prestasi Memuaskan"}</span>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-card-icon green">${_.clipboard}</div>
        <div class="stat-card-info">
          <div class="stat-card-label">Beban SKS Semester Ini</div>
          <div class="stat-card-value" data-count="${o}">0</div>
          <span class="stat-card-trend neutral">Maksimal Kuota: 24 SKS</span>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-card-icon amber">${_.book}</div>
        <div class="stat-card-info">
          <div class="stat-card-label">Mata Kuliah Diambil</div>
          <div class="stat-card-value" data-count="${u.length}">0</div>
          <span class="stat-card-trend up">KRS Terverifikasi BAAK</span>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-card-icon cyan">${_.calendar}</div>
        <div class="stat-card-info">
          <div class="stat-card-label">Sesi Hari Ini</div>
          <div class="stat-card-value" data-count="${m.length}">0</div>
          <span class="stat-card-trend neutral">${Z(f)}</span>
        </div>
      </div>
    </div>

    <div class="dashboard-grid mt-6">
      <div class="card bezel-card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Jadwal Kuliah Hari Ini — ${Z(f)}</h3>
            <p class="text-secondary" style="font-size:12px; margin-top:2px;">Pastikan presensi kehadiran Anda tercatat</p>
          </div>
          <span class="eyebrow-tag">KEHADIRAN</span>
        </div>
        ${$}
      </div>

      <div class="card bezel-card">
        <div class="card-header">
          <h3 class="card-title">Ringkasan Studi Akademik</h3>
        </div>
        <div class="academic-progress-card">
          <div class="progress-info-row">
            <span>Kemajuan SKS Kelulusan</span>
            <strong>${w} / 144 SKS</strong>
          </div>
          <div class="progress-bar-track">
            <div class="progress-bar-fill" style="width: ${Math.min(Math.round(w/144*100),100)}%"></div>
          </div>
          <div class="progress-meta-text">
            <span>${Math.min(Math.round(w/144*100),100)}% terselesaikan</span>
            <span>Target: 8 Semester</span>
          </div>
        </div>
      </div>
    </div>
  `}async function we(){let a="";return D("admin")?a=ge():D("dosen")?a=ke():a=be(),{html:a,init(){document.querySelectorAll(".stat-card-value[data-count]").forEach(t=>{const e=parseFloat(t.dataset.count);isNaN(e)||Ba(t,e)})}}}function Y({title:a,body:t,footer:e,size:l=""}){N();const n=document.getElementById("modal-root");if(!n)return;const s=l==="lg"?" modal-lg":"";n.innerHTML=`
    <div class="modal-overlay" id="modal-backdrop">
      <div class="modal${s}" role="dialog" id="modal-dialog">
        <div class="modal-header">
          <h3 class="modal-title">${a}</h3>
          <button class="modal-close" id="modal-close-btn" type="button">${_.x}</button>
        </div>
        <div class="modal-body" id="modal-body">
          ${t}
        </div>
        ${e?`<div class="modal-footer">${e}</div>`:""}
      </div>
    </div>
  `,document.getElementById("modal-backdrop").addEventListener("click",u=>{u.target.id==="modal-backdrop"&&N()}),document.getElementById("modal-close-btn").addEventListener("click",N),document.addEventListener("keydown",Ta)}function Ta(a){a.key==="Escape"&&N()}function N(){const a=document.getElementById("modal-root");a&&(a.innerHTML=""),document.removeEventListener("keydown",Ta)}function G({title:a,message:t,confirmText:e="Hapus",confirmClass:l="btn-danger",onConfirm:n}){Y({title:"",body:`
      <div class="confirm-body">
        <div class="confirm-icon danger">${_.alertCircle}</div>
        <h3 class="confirm-title">${g(a)}</h3>
        <p class="confirm-message">${g(t)}</p>
      </div>
    `,footer:`
      <button class="btn btn-secondary" id="confirm-cancel">Batal</button>
      <button class="btn ${l}" id="confirm-ok">${e}</button>
    `}),document.getElementById("confirm-cancel").addEventListener("click",N),document.getElementById("confirm-ok").addEventListener("click",()=>{N(),n()})}let T={search:"",prodi:"",angkatan:"",status:"",page:1};const ra=10;function _e(){let a=i.getAll("mahasiswa");const t=i.toMap("prodi"),e=i.toMap("users");if(T.search){const o=T.search.toLowerCase().trim();a=a.filter(f=>{const k=e[f.user_id];return(f.nim||"").toLowerCase().includes(o)||((k==null?void 0:k.full_name)||"").toLowerCase().includes(o)})}T.prodi&&(a=a.filter(o=>o.prodi_id===T.prodi)),T.angkatan&&(a=a.filter(o=>o.angkatan===parseInt(T.angkatan))),T.status&&(a=a.filter(o=>o.status===T.status));const l=a.length,n=Math.ceil(l/ra)||1,s=Math.min(T.page,n);return{items:a.slice((s-1)*ra,s*ra),total:l,totalPages:n,page:s,prodiMap:t,userMap:e}}function Na(){const{items:a,total:t,totalPages:e,page:l,prodiMap:n,userMap:s}=_e(),u=i.getAll("prodi"),o=[...new Set(i.getAll("mahasiswa").map(m=>m.angkatan))].sort();let f=a.map(m=>{const $=s[m.user_id],c=($==null?void 0:$.full_name)||"-",j=n[m.prodi_id],w=U(c),I=W(c),p={aktif:"badge-success",cuti:"badge-warning",lulus:"badge-info",DO:"badge-danger"}[m.status]||"badge-gray";return`
      <tr>
        <td>
          <div class="flex items-center gap-3">
            <div class="avatar" style="background: ${I}">${w}</div>
            <div>
              <div style="font-weight: 600;">${g(c)}</div>
              <div class="text-secondary" style="font-size: 12px;">${m.nim}</div>
            </div>
          </div>
        </td>
        <td>${g((j==null?void 0:j.nama)||"-")}</td>
        <td>${m.angkatan}</td>
        <td><span class="badge badge-dot ${p}">${m.status}</span></td>
        <td>${m.jenis_kelamin==="L"?"Laki-laki":"Perempuan"}</td>
        <td>
          <div class="table-actions">
            <button class="btn btn-ghost btn-icon btn-sm" data-action="edit" data-id="${m.id}" title="Edit">${_.edit}</button>
            <button class="btn btn-ghost btn-icon btn-sm" data-action="delete" data-id="${m.id}" title="Hapus">${_.trash}</button>
          </div>
        </td>
      </tr>
    `}).join("");f||(f=`<tr><td colspan="6"><div class="empty-state"><div class="empty-state-icon">${_.userGraduate}</div><div class="empty-state-title">Tidak ada data</div><div class="empty-state-desc">Belum ada data mahasiswa yang sesuai filter.</div></div></td></tr>`);let k="";if(e>1){let m="";for(let $=1;$<=e;$++)m+=`<button class="pagination-btn ${$===l?"active":""}" data-page="${$}">${$}</button>`;k=`
      <div class="table-pagination">
        <span>Menampilkan ${(l-1)*ra+1}-${Math.min(l*ra,t)} dari ${t} data</span>
        <div class="pagination-pages">
          <button class="pagination-btn" data-page="${Math.max(1,l-1)}" ${l===1?"disabled":""}>${_.chevronLeft}</button>
          ${m}
          <button class="pagination-btn" data-page="${Math.min(e,l+1)}" ${l===e?"disabled":""}>${_.chevronRight}</button>
        </div>
      </div>
    `}return`
    <div class="table-container">
      <div class="table-toolbar">
        <div class="table-search">
          ${_.search}
          <input type="text" id="mhs-search" placeholder="Cari NIM atau nama..." value="${T.search}" />
        </div>
        <div class="table-filters">
          <select class="select-filter" id="mhs-filter-prodi">
            <option value="">Semua Prodi</option>
            ${u.map(m=>`<option value="${m.id}" ${T.prodi===m.id?"selected":""}>${g(m.nama)}</option>`).join("")}
          </select>
          <select class="select-filter" id="mhs-filter-angkatan">
            <option value="">Semua Angkatan</option>
            ${o.map(m=>`<option value="${m}" ${T.angkatan===String(m)?"selected":""}>${m}</option>`).join("")}
          </select>
          <select class="select-filter" id="mhs-filter-status">
            <option value="">Semua Status</option>
            <option value="aktif" ${T.status==="aktif"?"selected":""}>Aktif</option>
            <option value="cuti" ${T.status==="cuti"?"selected":""}>Cuti</option>
            <option value="lulus" ${T.status==="lulus"?"selected":""}>Lulus</option>
            <option value="DO" ${T.status==="DO"?"selected":""}>DO</option>
          </select>
        </div>
      </div>
      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Mahasiswa</th>
              <th>Program Studi</th>
              <th>Angkatan</th>
              <th>Status</th>
              <th>Jenis Kelamin</th>
              <th style="width: 100px;">Aksi</th>
            </tr>
          </thead>
          <tbody>${f}</tbody>
        </table>
      </div>
      ${k}
    </div>
  `}function Ha(a=null){const t=i.getAll("prodi"),e=a?i.getById("mahasiswa",a):null,l=e?i.getAll("users").find(o=>o.id===e.user_id):null,n=!!e,s=n?"Edit Mahasiswa":"Tambah Mahasiswa",u=`
    <form id="mhs-form">
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Nama Lengkap <span class="required">*</span></label>
          <input class="form-control" name="full_name" value="${g((l==null?void 0:l.full_name)||"")}" required />
        </div>
        <div class="form-group">
          <label class="form-label">NIM <span class="required">*</span></label>
          <input class="form-control" name="nim" value="${g((e==null?void 0:e.nim)||"")}" required />
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Email</label>
          <input class="form-control" name="email" type="email" value="${g((l==null?void 0:l.email)||"")}" />
        </div>
        <div class="form-group">
          <label class="form-label">Program Studi <span class="required">*</span></label>
          <select class="form-control" name="prodi_id" required>
            <option value="">Pilih Prodi</option>
            ${t.map(o=>`<option value="${o.id}" ${(e==null?void 0:e.prodi_id)===o.id?"selected":""}>${g(o.nama)}</option>`).join("")}
          </select>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Angkatan</label>
          <input class="form-control" name="angkatan" type="number" min="2015" max="2030" value="${(e==null?void 0:e.angkatan)||new Date().getFullYear()}" />
        </div>
        <div class="form-group">
          <label class="form-label">Status</label>
          <select class="form-control" name="status">
            ${["aktif","cuti","lulus","DO"].map(o=>`<option value="${o}" ${(e==null?void 0:e.status)===o?"selected":""}>${o}</option>`).join("")}
          </select>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Jenis Kelamin</label>
          <select class="form-control" name="jenis_kelamin">
            <option value="L" ${(e==null?void 0:e.jenis_kelamin)==="L"?"selected":""}>Laki-laki</option>
            <option value="P" ${(e==null?void 0:e.jenis_kelamin)==="P"?"selected":""}>Perempuan</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">No. HP</label>
          <input class="form-control" name="no_hp" value="${g((e==null?void 0:e.no_hp)||"")}" />
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Tempat Lahir</label>
          <input class="form-control" name="tempat_lahir" value="${g((e==null?void 0:e.tempat_lahir)||"")}" />
        </div>
        <div class="form-group">
          <label class="form-label">Tanggal Lahir</label>
          <input class="form-control" name="tanggal_lahir" type="date" value="${g((e==null?void 0:e.tanggal_lahir)||"")}" />
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Alamat</label>
        <textarea class="form-control" name="alamat" rows="2">${g((e==null?void 0:e.alamat)||"")}</textarea>
      </div>
    </form>
  `;Y({title:s,body:u,size:"lg",footer:`
      <button class="btn btn-secondary" id="mhs-cancel">Batal</button>
      <button class="btn btn-primary" id="mhs-save">${n?"Simpan":"Tambah"}</button>
    `}),document.getElementById("mhs-cancel").addEventListener("click",N),document.getElementById("mhs-save").addEventListener("click",()=>{const o=document.getElementById("mhs-form"),f=new FormData(o),k=Object.fromEntries(f),m={full_name:{type:"string",required:!0,maxLength:100,label:"Nama Lengkap",noInjection:!0},nim:{type:"string",required:!0,maxLength:20,identifier:!0,label:"NIM",noInjection:!0},email:{type:"email",label:"Email"},prodi_id:{type:"string",required:!0,maxLength:50,label:"Program Studi"},angkatan:{type:"number",integer:!0,min:2e3,max:2099,default:new Date().getFullYear(),label:"Angkatan"},status:{type:"enum",allowed:["aktif","cuti","lulus","DO"],default:"aktif",label:"Status"},jenis_kelamin:{type:"enum",allowed:["L","P"],default:"L",label:"Jenis Kelamin"},no_hp:{type:"string",maxLength:20,label:"No. HP",noInjection:!0},tempat_lahir:{type:"string",maxLength:50,label:"Tempat Lahir",noInjection:!0},tanggal_lahir:{type:"string",maxLength:15,label:"Tanggal Lahir"},alamat:{type:"string",maxLength:255,label:"Alamat",noInjection:!0}},$=aa(m,k);if(!$.valid){y.error("Validasi Gagal",$.errors[0]);return}const c=$.data;if(i.getAll("mahasiswa").find(I=>I.nim.toLowerCase()===c.nim.toLowerCase()&&I.id!==a)){y.error("NIM Duplikat",`NIM '${c.nim}' sudah digunakan oleh mahasiswa lain.`);return}if(n)i.update("mahasiswa",a,{nim:c.nim,prodi_id:c.prodi_id,angkatan:c.angkatan,status:c.status,jenis_kelamin:c.jenis_kelamin,no_hp:c.no_hp,tempat_lahir:c.tempat_lahir,tanggal_lahir:c.tanggal_lahir,alamat:c.alamat}),l&&i.update("users",l.id,{full_name:c.full_name,email:c.email||l.email}),y.success("Berhasil","Data mahasiswa berhasil diperbarui.");else{const I="user-"+Date.now();i.create("users",{id:I,email:c.email||`${c.nim.toLowerCase()}@student.sikampus.ac.id`,password:"mhs123",role:"mahasiswa",full_name:c.full_name,created_at:new Date().toISOString()}),i.create("mahasiswa",{user_id:I,nim:c.nim,prodi_id:c.prodi_id,angkatan:c.angkatan,status:c.status,jenis_kelamin:c.jenis_kelamin,tempat_lahir:c.tempat_lahir,tanggal_lahir:c.tanggal_lahir,alamat:c.alamat,no_hp:c.no_hp}),y.success("Berhasil","Mahasiswa baru berhasil ditambahkan.")}N(),la()})}function la(){const a=document.getElementById("mhs-content");a&&(a.innerHTML=Na(),qa())}function qa(){const a=document.getElementById("mhs-search");a&&a.addEventListener("input",ua(t=>{T.search=t.target.value,T.page=1,la()})),["mhs-filter-prodi","mhs-filter-angkatan","mhs-filter-status"].forEach(t=>{const e=document.getElementById(t);e&&e.addEventListener("change",l=>{const n=t.replace("mhs-filter-","");T[n]=l.target.value,T.page=1,la()})}),document.querySelectorAll('[data-action="edit"]').forEach(t=>{t.addEventListener("click",()=>Ha(t.dataset.id))}),document.querySelectorAll('[data-action="delete"]').forEach(t=>{t.addEventListener("click",()=>{if(!D("admin")){y.error("Akses Ditolak","Hanya administrator yang diizinkan menghapus data mahasiswa.");return}const e=i.getById("mahasiswa",t.dataset.id),l=F();if(e!=null&&e.user_id&&e.user_id===(l==null?void 0:l.id)){y.error("Operasi Ditolak","Anda tidak dapat menghapus akun Anda sendiri.");return}e&&i.getAll("users").find(n=>n.id===e.user_id),G({title:"Hapus Mahasiswa?",onConfirm:()=>{const n=t.dataset.id;i.remove("mahasiswa",n),e!=null&&e.user_id&&i.remove("users",e.user_id),i.removeWhere("krs",s=>s.mahasiswa_id===n),i.removeWhere("nilai",s=>s.mahasiswa_id===n),i.removeWhere("presensi",s=>s.mahasiswa_id===n),y.success("Dihapus","Data mahasiswa beserta riwayat KRS, nilai, dan presensi telah dibersihkan."),la()}})})}),document.querySelectorAll(".pagination-btn[data-page]").forEach(t=>{t.addEventListener("click",()=>{T.page=parseInt(t.dataset.page),la()})})}async function ye(){return T={search:"",prodi:"",angkatan:"",status:"",page:1},{html:`
    <div class="page-header">
      <div>
        <h1 class="page-title">Mahasiswa</h1>
        <p class="page-subtitle">Kelola data mahasiswa</p>
      </div>
      <button class="btn btn-primary" id="mhs-add">
        ${_.plus} Tambah Mahasiswa
      </button>
    </div>
    <div id="mhs-content">
      ${Na()}
    </div>
  `,init(){var t;qa(),(t=document.getElementById("mhs-add"))==null||t.addEventListener("click",()=>Ha())}}}let z={search:"",prodi:"",page:1};const oa=10;function $e(){let a=i.getAll("dosen");const t=i.toMap("prodi"),e=i.toMap("users");if(z.search){const o=z.search.toLowerCase().trim();a=a.filter(f=>{const k=e[f.user_id];return(f.nidn||"").toLowerCase().includes(o)||((k==null?void 0:k.full_name)||"").toLowerCase().includes(o)})}z.prodi&&(a=a.filter(o=>o.prodi_id===z.prodi));const l=a.length,n=Math.ceil(l/oa)||1,s=Math.min(z.page,n);return{items:a.slice((s-1)*oa,s*oa),total:l,totalPages:n,page:s,prodiMap:t,userMap:e}}function Ra(){const{items:a,total:t,totalPages:e,page:l,prodiMap:n,userMap:s}=$e(),u=i.getAll("prodi");let o=a.map(k=>{const m=s[k.user_id],$=(m==null?void 0:m.full_name)||"-",c=n[k.prodi_id],j=U($);return`
      <tr>
        <td>
          <div class="flex items-center gap-3">
            <div class="avatar" style="background: ${W($)}">${j}</div>
            <div>
              <div style="font-weight: 600;">${g($)}</div>
              <div class="text-secondary" style="font-size: 12px;">NIDN: ${k.nidn}</div>
            </div>
          </div>
        </td>
        <td>${g((c==null?void 0:c.nama)||"-")}</td>
        <td>${g(k.jabatan_fungsional||"-")}</td>
        <td>${g(k.pendidikan_terakhir||"-")}</td>
        <td>${g(k.bidang_keahlian||"-")}</td>
        <td>
          <div class="table-actions">
            <button class="btn btn-ghost btn-icon btn-sm" data-action="edit" data-id="${k.id}" title="Edit">${_.edit}</button>
            <button class="btn btn-ghost btn-icon btn-sm" data-action="delete" data-id="${k.id}" title="Hapus">${_.trash}</button>
          </div>
        </td>
      </tr>
    `}).join("");o||(o=`<tr><td colspan="6"><div class="empty-state"><div class="empty-state-icon">${_.briefcase}</div><div class="empty-state-title">Tidak ada data</div></div></td></tr>`);let f="";if(e>1){let k="";for(let m=1;m<=e;m++)k+=`<button class="pagination-btn ${m===l?"active":""}" data-page="${m}">${m}</button>`;f=`<div class="table-pagination"><span>${(l-1)*oa+1}-${Math.min(l*oa,t)} dari ${t}</span><div class="pagination-pages"><button class="pagination-btn" data-page="${Math.max(1,l-1)}" ${l===1?"disabled":""}>${_.chevronLeft}</button>${k}<button class="pagination-btn" data-page="${Math.min(e,l+1)}" ${l===e?"disabled":""}>${_.chevronRight}</button></div></div>`}return`
    <div class="table-container">
      <div class="table-toolbar">
        <div class="table-search">${_.search}<input type="text" id="dsn-search" placeholder="Cari NIDN atau nama..." value="${z.search}" /></div>
        <div class="table-filters">
          <select class="select-filter" id="dsn-filter-prodi">
            <option value="">Semua Prodi</option>
            ${u.map(k=>`<option value="${k.id}" ${z.prodi===k.id?"selected":""}>${g(k.nama)}</option>`).join("")}
          </select>
        </div>
      </div>
      <div class="table-wrapper">
        <table>
          <thead><tr><th>Dosen</th><th>Prodi</th><th>Jabatan</th><th>Pendidikan</th><th>Keahlian</th><th style="width:100px;">Aksi</th></tr></thead>
          <tbody>${o}</tbody>
        </table>
      </div>
      ${f}
    </div>
  `}function Fa(a=null){const t=i.getAll("prodi"),e=a?i.getById("dosen",a):null,l=e?i.getAll("users").find(u=>u.id===e.user_id):null,n=!!e,s=`
    <form id="dsn-form">
      <div class="form-row">
        <div class="form-group"><label class="form-label">Nama Lengkap <span class="required">*</span></label><input class="form-control" name="full_name" value="${g((l==null?void 0:l.full_name)||"")}" required /></div>
        <div class="form-group"><label class="form-label">NIDN <span class="required">*</span></label><input class="form-control" name="nidn" value="${g((e==null?void 0:e.nidn)||"")}" required /></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">NIP</label><input class="form-control" name="nip" value="${g((e==null?void 0:e.nip)||"")}" /></div>
        <div class="form-group"><label class="form-label">Email</label><input class="form-control" name="email" type="email" value="${g((l==null?void 0:l.email)||"")}" /></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Program Studi <span class="required">*</span></label><select class="form-control" name="prodi_id" required><option value="">Pilih</option>${t.map(u=>`<option value="${u.id}" ${(e==null?void 0:e.prodi_id)===u.id?"selected":""}>${g(u.nama)}</option>`).join("")}</select></div>
        <div class="form-group"><label class="form-label">Jabatan Fungsional</label><input class="form-control" name="jabatan_fungsional" value="${g((e==null?void 0:e.jabatan_fungsional)||"")}" /></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Jenis Kelamin</label><select class="form-control" name="jenis_kelamin"><option value="L" ${(e==null?void 0:e.jenis_kelamin)==="L"?"selected":""}>Laki-laki</option><option value="P" ${(e==null?void 0:e.jenis_kelamin)==="P"?"selected":""}>Perempuan</option></select></div>
        <div class="form-group"><label class="form-label">Pendidikan Terakhir</label><input class="form-control" name="pendidikan_terakhir" value="${g((e==null?void 0:e.pendidikan_terakhir)||"")}" /></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Bidang Keahlian</label><input class="form-control" name="bidang_keahlian" value="${g((e==null?void 0:e.bidang_keahlian)||"")}" /></div>
        <div class="form-group"><label class="form-label">No. HP</label><input class="form-control" name="no_hp" value="${g((e==null?void 0:e.no_hp)||"")}" /></div>
      </div>
    </form>
  `;Y({title:n?"Edit Dosen":"Tambah Dosen",body:s,size:"lg",footer:`<button class="btn btn-secondary" id="dsn-cancel">Batal</button><button class="btn btn-primary" id="dsn-save">${n?"Simpan":"Tambah"}</button>`}),document.getElementById("dsn-cancel").addEventListener("click",N),document.getElementById("dsn-save").addEventListener("click",()=>{const u=new FormData(document.getElementById("dsn-form")),o=Object.fromEntries(u),k=aa({full_name:{type:"string",required:!0,maxLength:100,label:"Nama Lengkap",noInjection:!0},nidn:{type:"string",required:!0,maxLength:25,identifier:!0,label:"NIDN",noInjection:!0},nip:{type:"string",maxLength:30,identifier:!0,label:"NIP",noInjection:!0},email:{type:"email",label:"Email"},prodi_id:{type:"string",required:!0,maxLength:50,label:"Program Studi"},jabatan_fungsional:{type:"string",maxLength:50,label:"Jabatan Fungsional",noInjection:!0},jenis_kelamin:{type:"enum",allowed:["L","P"],default:"L",label:"Jenis Kelamin"},pendidikan_terakhir:{type:"string",maxLength:20,label:"Pendidikan Terakhir",noInjection:!0},bidang_keahlian:{type:"string",maxLength:100,label:"Bidang Keahlian",noInjection:!0},no_hp:{type:"string",maxLength:20,label:"No. HP",noInjection:!0}},o);if(!k.valid){y.error("Validasi Gagal",k.errors[0]);return}const m=k.data;if(i.getAll("dosen").find(j=>j.nidn.toLowerCase()===m.nidn.toLowerCase()&&j.id!==a)){y.error("NIDN Duplikat",`NIDN '${m.nidn}' sudah digunakan oleh dosen lain.`);return}if(n)i.update("dosen",a,{nidn:m.nidn,nip:m.nip,prodi_id:m.prodi_id,jabatan_fungsional:m.jabatan_fungsional,jenis_kelamin:m.jenis_kelamin,pendidikan_terakhir:m.pendidikan_terakhir,bidang_keahlian:m.bidang_keahlian,no_hp:m.no_hp}),l&&i.update("users",l.id,{full_name:m.full_name,email:m.email||l.email}),y.success("Berhasil","Data dosen berhasil diperbarui.");else{const j="user-"+Date.now();i.create("users",{id:j,email:m.email||`${m.nidn.toLowerCase()}@sikampus.ac.id`,password:"dosen123",role:"dosen",full_name:m.full_name,created_at:new Date().toISOString()}),i.create("dosen",{user_id:j,nidn:m.nidn,nip:m.nip,prodi_id:m.prodi_id,jabatan_fungsional:m.jabatan_fungsional,jenis_kelamin:m.jenis_kelamin,pendidikan_terakhir:m.pendidikan_terakhir,bidang_keahlian:m.bidang_keahlian,no_hp:m.no_hp}),y.success("Berhasil","Dosen baru berhasil ditambahkan.")}N(),da()})}function da(){const a=document.getElementById("dsn-content");a&&(a.innerHTML=Ra(),za())}function za(){var a,t;(a=document.getElementById("dsn-search"))==null||a.addEventListener("input",ua(e=>{z.search=e.target.value,z.page=1,da()})),(t=document.getElementById("dsn-filter-prodi"))==null||t.addEventListener("change",e=>{z.prodi=e.target.value,z.page=1,da()}),document.querySelectorAll('[data-action="edit"]').forEach(e=>e.addEventListener("click",()=>Fa(e.dataset.id))),document.querySelectorAll('[data-action="delete"]').forEach(e=>e.addEventListener("click",()=>{if(!D("admin")){y.error("Akses Ditolak","Hanya administrator yang diizinkan menghapus data dosen.");return}const l=i.getById("dosen",e.dataset.id),n=F();if(l!=null&&l.user_id&&l.user_id===(n==null?void 0:n.id)){y.error("Operasi Ditolak","Anda tidak dapat menghapus akun Anda sendiri.");return}const s=l?i.getAll("users").find(u=>u.id===l.user_id):null;G({title:"Hapus Dosen?",message:`Data "${(s==null?void 0:s.full_name)||""}" akan dihapus. Jadwal yang diampu dosen ini akan dialihkan ke status belum ditentukan.`,onConfirm:()=>{const u=e.dataset.id;i.remove("dosen",u),l!=null&&l.user_id&&i.remove("users",l.user_id),i.getAll("jadwal").filter(f=>f.dosen_id===u).forEach(f=>i.update("jadwal",f.id,{dosen_id:null})),y.success("Dihapus","Data dosen berhasil dihapus."),da()}})})),document.querySelectorAll(".pagination-btn[data-page]").forEach(e=>e.addEventListener("click",()=>{z.page=parseInt(e.dataset.page),da()}))}async function je(){return z={search:"",prodi:"",page:1},{html:`<div class="page-header"><div><h1 class="page-title">Dosen</h1><p class="page-subtitle">Kelola data dosen</p></div><button class="btn btn-primary" id="dsn-add">${_.plus} Tambah Dosen</button></div><div id="dsn-content">${Ra()}</div>`,init(){var a;za(),(a=document.getElementById("dsn-add"))==null||a.addEventListener("click",()=>Fa())}}}async function Se(){const a=i.getAll("prodi");let t="";function e(){let u=i.getAll("mata_kuliah");const o=i.toMap("prodi");t&&(u=u.filter(k=>k.prodi_id===t)),u.sort((k,m)=>k.kode.localeCompare(m.kode));const f=u.map(k=>{var m;return`
      <tr>
        <td><strong>${g(k.kode)}</strong></td>
        <td>
          <div style="font-weight:600;">${g(k.nama)}</div>
          ${k.deskripsi?`<div class="text-secondary" style="font-size:12px;">${g(k.deskripsi)}</div>`:""}
        </td>
        <td class="text-center font-bold">${k.sks}</td>
        <td class="text-center">${k.semester_ke}</td>
        <td><span class="badge ${k.jenis==="wajib"?"badge-primary":"badge-gray"}">${k.jenis}</span></td>
        <td>${g(((m=o[k.prodi_id])==null?void 0:m.nama)||"-")}</td>
        ${D("admin")?`
          <td>
            <div class="table-actions">
              <button class="btn btn-ghost btn-icon btn-sm" data-action="edit-mk" data-id="${k.id}" title="Edit">${_.edit}</button>
              <button class="btn btn-ghost btn-icon btn-sm" data-action="del-mk" data-id="${k.id}" title="Hapus">${_.trash}</button>
            </div>
          </td>
        `:""}
      </tr>
    `}).join("")||'<tr><td colspan="7"><div class="empty-state"><div class="empty-state-title">Tidak ada data mata kuliah</div></div></td></tr>';return`
      <div class="table-container">
        <div class="table-toolbar">
          <div class="table-filters">
            <select class="select-filter" id="mk-filter-prodi">
              <option value="">Semua Program Studi</option>
              ${a.map(k=>`<option value="${k.id}" ${t===k.id?"selected":""}>${g(k.nama)}</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Kode</th>
                <th>Nama Mata Kuliah</th>
                <th class="text-center">SKS</th>
                <th class="text-center">Semester</th>
                <th>Jenis</th>
                <th>Program Studi</th>
                ${D("admin")?'<th style="width:90px;">Aksi</th>':""}
              </tr>
            </thead>
            <tbody>${f}</tbody>
          </table>
        </div>
      </div>
    `}function l(u=null){if(!D("admin")){y.error("Akses Ditolak","Hanya administrator yang diizinkan mengelola mata kuliah.");return}const o=u?i.getById("mata_kuliah",u):null,f=`
      <form id="mk-form">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Kode MK <span class="required">*</span></label>
            <input class="form-control" name="kode" value="${g((o==null?void 0:o.kode)||"")}" placeholder="Contoh: IF201" required />
          </div>
          <div class="form-group">
            <label class="form-label">Nama Mata Kuliah <span class="required">*</span></label>
            <input class="form-control" name="nama" value="${g((o==null?void 0:o.nama)||"")}" placeholder="Contoh: Algoritma & Struktur Data" required />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">SKS <span class="required">*</span></label>
            <input class="form-control" name="sks" type="number" min="1" max="6" value="${(o==null?void 0:o.sks)||3}" required />
          </div>
          <div class="form-group">
            <label class="form-label">Semester Ke</label>
            <input class="form-control" name="semester_ke" type="number" min="1" max="8" value="${(o==null?void 0:o.semester_ke)||1}" required />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Program Studi <span class="required">*</span></label>
            <select class="form-control" name="prodi_id" required>
              <option value="">Pilih Program Studi</option>
              ${a.map(k=>`<option value="${k.id}" ${(o==null?void 0:o.prodi_id)===k.id?"selected":""}>${g(k.nama)}</option>`).join("")}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Jenis</label>
            <select class="form-control" name="jenis">
              <option value="wajib" ${(o==null?void 0:o.jenis)==="wajib"?"selected":""}>Wajib</option>
              <option value="pilihan" ${(o==null?void 0:o.jenis)==="pilihan"?"selected":""}>Pilihan</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Deskripsi Ringkas</label>
          <textarea class="form-control" name="deskripsi" rows="2">${g((o==null?void 0:o.deskripsi)||"")}</textarea>
        </div>
      </form>
    `;Y({title:u?"Edit Mata Kuliah":"Tambah Mata Kuliah",body:f,size:"lg",footer:'<button class="btn btn-secondary" id="mk-cancel">Batal</button><button class="btn btn-primary" id="mk-save">Simpan</button>'}),document.getElementById("mk-cancel").addEventListener("click",N),document.getElementById("mk-save").addEventListener("click",()=>{const k=Object.fromEntries(new FormData(document.getElementById("mk-form"))),$=aa({kode:{type:"string",required:!0,maxLength:15,identifier:!0,label:"Kode Mata Kuliah",noInjection:!0},nama:{type:"string",required:!0,maxLength:100,label:"Nama Mata Kuliah",noInjection:!0},prodi_id:{type:"string",required:!0,maxLength:50,label:"Program Studi"},sks:{type:"number",integer:!0,min:1,max:8,default:3,label:"SKS"},semester_ke:{type:"number",integer:!0,min:1,max:8,default:1,label:"Semester"},jenis:{type:"enum",allowed:["wajib","pilihan"],default:"wajib",label:"Jenis Mata Kuliah"},deskripsi:{type:"string",maxLength:500,label:"Deskripsi",noInjection:!0}},k);if(!$.valid){y.error("Validasi Gagal",$.errors[0]);return}const c={...$.data,kode:$.data.kode.toUpperCase()};if(i.getAll("mata_kuliah").find(I=>I.kode.toUpperCase()===c.kode&&I.id!==u)){y.error("Kode Duplikat",`Kode '${c.kode}' sudah digunakan oleh mata kuliah lain.`);return}u?(i.update("mata_kuliah",u,c),y.success("Diperbarui","Data mata kuliah berhasil diperbarui.")):(i.create("mata_kuliah",c),y.success("Ditambahkan","Mata kuliah baru berhasil ditambahkan.")),N(),n()})}function n(){const u=document.getElementById("mk-content");u&&(u.innerHTML=e(),s())}function s(){var u;(u=document.getElementById("mk-filter-prodi"))==null||u.addEventListener("change",o=>{t=o.target.value,n()}),document.querySelectorAll('[data-action="edit-mk"]').forEach(o=>o.addEventListener("click",()=>{if(!D("admin")){y.error("Akses Ditolak","Hanya administrator yang diizinkan mengedit mata kuliah.");return}l(o.dataset.id)})),document.querySelectorAll('[data-action="del-mk"]').forEach(o=>o.addEventListener("click",()=>{if(!D("admin")){y.error("Akses Ditolak","Hanya administrator yang diizinkan menghapus mata kuliah.");return}G({title:"Hapus Mata Kuliah?",message:"Mata kuliah dan seluruh jadwal perkuliahan terkait akan dibersihkan.",onConfirm:()=>{const f=o.dataset.id;i.remove("mata_kuliah",f);const k=new Set(i.getAll("jadwal").filter(m=>m.mata_kuliah_id===f).map(m=>m.id));i.removeWhere("jadwal",m=>m.mata_kuliah_id===f),i.removeWhere("krs",m=>k.has(m.jadwal_id)),i.removeWhere("nilai",m=>k.has(m.jadwal_id)),i.removeWhere("presensi",m=>k.has(m.jadwal_id)),y.success("Dihapus","Mata kuliah berhasil dihapus."),n()}})}))}return{html:`
      <div class="page-header">
        <div>
          <h1 class="page-title">Mata Kuliah</h1>
          <p class="page-subtitle">Kelola kurikulum & mata kuliah program studi</p>
        </div>
        ${D("admin")?`<button class="btn btn-primary" id="mk-add">${_.plus} Tambah Mata Kuliah</button>`:""}
      </div>
      <div id="mk-content">${e()}</div>
    `,init(){var u;s(),(u=document.getElementById("mk-add"))==null||u.addEventListener("click",()=>l())}}}async function Ae(){function a(){return`
      <div class="table-container">
        <div class="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Kode</th>
                <th>Nama Semester</th>
                <th>Tanggal Mulai</th>
                <th>Tanggal Selesai</th>
                <th>Status</th>
                <th style="width:140px;">Aksi</th>
              </tr>
            </thead>
            <tbody>${i.getAll("semester").sort((u,o)=>o.kode.localeCompare(u.kode)).map(u=>`
      <tr>
        <td><strong>${g(u.kode)}</strong></td>
        <td>${g(u.nama)}</td>
        <td>${Aa(u.tanggal_mulai)}</td>
        <td>${Aa(u.tanggal_selesai)}</td>
        <td>${u.is_active?'<span class="badge badge-success badge-dot">Aktif</span>':'<span class="badge badge-gray">Tidak Aktif</span>'}</td>
        <td>
          <div class="table-actions">
            ${u.is_active?"":`<button class="btn btn-sm btn-secondary" data-action="activate-sem" data-id="${u.id}">Aktifkan</button>`}
            <button class="btn btn-ghost btn-icon btn-sm" data-action="edit-sem" data-id="${u.id}" title="Edit">${_.edit}</button>
            <button class="btn btn-ghost btn-icon btn-sm" data-action="del-sem" data-id="${u.id}" title="Hapus">${_.trash}</button>
          </div>
        </td>
      </tr>
    `).join("")||'<tr><td colspan="6"><div class="empty-state"><div class="empty-state-title">Tidak ada semester</div></div></td></tr>'}</tbody>
          </table>
        </div>
      </div>
    `}function t(n=null){const s=n?i.getById("semester",n):null,u=`
      <form id="sem-form">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Kode Semester <span class="required">*</span></label>
            <input class="form-control" name="kode" value="${g((s==null?void 0:s.kode)||"")}" placeholder="Contoh: 2024/2025-1" required />
          </div>
          <div class="form-group">
            <label class="form-label">Nama Semester <span class="required">*</span></label>
            <input class="form-control" name="nama" value="${g((s==null?void 0:s.nama)||"")}" placeholder="Contoh: Ganjil 2024/2025" required />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Tanggal Mulai</label>
            <input class="form-control" name="tanggal_mulai" type="date" value="${(s==null?void 0:s.tanggal_mulai)||""}" />
          </div>
          <div class="form-group">
            <label class="form-label">Tanggal Selesai</label>
            <input class="form-control" name="tanggal_selesai" type="date" value="${(s==null?void 0:s.tanggal_selesai)||""}" />
          </div>
        </div>
      </form>
    `;Y({title:n?"Edit Semester":"Tambah Semester",body:u,footer:'<button class="btn btn-secondary" id="sem-cancel">Batal</button><button class="btn btn-primary" id="sem-save">Simpan</button>'}),document.getElementById("sem-cancel").addEventListener("click",N),document.getElementById("sem-save").addEventListener("click",()=>{if(!D("admin")){y.error("Akses Ditolak","Hanya Administrator yang memiliki izin mengelola semester.");return}const o=Object.fromEntries(new FormData(document.getElementById("sem-form"))),k=aa({kode:{type:"string",required:!0,maxLength:25,identifier:!0,label:"Kode Semester",noInjection:!0},nama:{type:"string",required:!0,maxLength:50,label:"Nama Semester",noInjection:!0},tanggal_mulai:{type:"string",maxLength:15,label:"Tanggal Mulai"},tanggal_selesai:{type:"string",maxLength:15,label:"Tanggal Selesai"}},o);if(!k.valid){y.error("Validasi Gagal",k.errors[0]);return}const m=k.data;if(i.getAll("semester").find(c=>c.kode.toLowerCase()===m.kode.toLowerCase()&&c.id!==n)){y.error("Kode Duplikat",`Kode semester '${m.kode}' sudah digunakan.`);return}n?i.update("semester",n,m):i.create("semester",{...m,is_active:!1}),N(),y.success("Berhasil Disimpan","Data semester akademik telah diperbarui."),e()})}function e(){const n=document.getElementById("sem-content");n&&(n.innerHTML=a(),l())}function l(){document.querySelectorAll('[data-action="activate-sem"]').forEach(n=>n.addEventListener("click",()=>{if(!D("admin")){y.error("Akses Ditolak","Hanya Administrator yang memiliki izin mengaktifkan semester.");return}i.getAll("semester").forEach(s=>i.update("semester",s.id,{is_active:!1})),i.update("semester",n.dataset.id,{is_active:!0}),y.success("Semester Diaktifkan","Semester aktif akademik telah diperbarui."),e()})),document.querySelectorAll('[data-action="edit-sem"]').forEach(n=>n.addEventListener("click",()=>{if(!D("admin")){y.error("Akses Ditolak");return}t(n.dataset.id)})),document.querySelectorAll('[data-action="del-sem"]').forEach(n=>n.addEventListener("click",()=>{if(!D("admin")){y.error("Akses Ditolak");return}const s=i.getById("semester",n.dataset.id);if(s!=null&&s.is_active){y.error("Tidak Diizinkan","Tidak dapat menghapus semester aktif. Aktifkan semester lain terlebih dahulu.");return}G({title:"Hapus Semester?",message:"Data semester beserta jadwal dan KRS terkait akan dihapus permanen.",onConfirm:()=>{const u=n.dataset.id;i.remove("semester",u);const o=new Set(i.getAll("jadwal").filter(f=>f.semester_id===u).map(f=>f.id));i.removeWhere("jadwal",f=>f.semester_id===u),i.removeWhere("krs",f=>f.semester_id===u),i.removeWhere("presensi",f=>o.has(f.jadwal_id)),y.success("Dihapus","Semester berhasil dihapus."),e()}})}))}return{html:`
      <div class="page-header">
        <div>
          <h1 class="page-title">Semester Akademik</h1>
          <p class="page-subtitle">Kelola kalender dan periode semester aktif</p>
        </div>
        <button class="btn btn-primary" id="sem-add">${_.plus} Tambah Semester</button>
      </div>
      <div id="sem-content">${a()}</div>
    `,init(){var n;l(),(n=document.getElementById("sem-add"))==null||n.addEventListener("click",()=>t())}}}async function Me(){const a=i.getActiveSemester(),t=F(),e=t==null?void 0:t.role;let l="",n="",s="";function u(){const m=i.toMap("mata_kuliah"),$=i.toMap("dosen"),c=i.toMap("users"),j=i.toMap("prodi"),w=i.getAll("prodi"),I=i.getAll("krs");let p=i.getAll("jadwal").filter(d=>d.semester_id===(a==null?void 0:a.id));if(e==="dosen"){const d=i.getAll("dosen").find(r=>r.user_id===t.id);d&&(p=p.filter(r=>r.dosen_id===d.id))}else if(e==="mahasiswa"){const d=i.getAll("mahasiswa").find(r=>r.user_id===t.id);if(d){const r=new Set(I.filter(b=>b.mahasiswa_id===d.id&&b.semester_id===(a==null?void 0:a.id)&&b.status==="disetujui").map(b=>b.jadwal_id));p=p.filter(b=>r.has(b.id))}}if(l&&(p=p.filter(d=>d.hari===l)),n&&(p=p.filter(d=>{const r=m[d.mata_kuliah_id];return(r==null?void 0:r.prodi_id)===n})),s){const d=s.toLowerCase();p=p.filter(r=>{const b=m[r.mata_kuliah_id],A=$[r.dosen_id],x=A?c[A.user_id]:null;return((b==null?void 0:b.nama)||"").toLowerCase().includes(d)||((b==null?void 0:b.kode)||"").toLowerCase().includes(d)||((x==null?void 0:x.full_name)||"").toLowerCase().includes(d)||(r.ruangan||"").toLowerCase().includes(d)||(r.kelas||"").toLowerCase().includes(d)})}p.sort((d,r)=>Ma(d.hari)-Ma(r.hari)||d.jam_mulai.localeCompare(r.jam_mulai));const h=p.map(d=>{var B;const r=m[d.mata_kuliah_id],b=$[d.dosen_id],A=b?c[b.user_id]:null,x=I.filter(S=>S.jadwal_id===d.id&&S.status==="disetujui").length,v=d.kapasitas?Math.round(x/d.kapasitas*100):0,E=v>=100?"badge-danger":v>=80?"badge-warning":"badge-primary";return`
        <tr>
          <td>
            <div style="font-weight:700;color:var(--text-primary);">${g((r==null?void 0:r.nama)||"-")}</div>
            <div class="text-secondary" style="font-size:12px;">${(r==null?void 0:r.kode)||"-"} · ${(r==null?void 0:r.sks)||0} SKS · ${((B=j[r==null?void 0:r.prodi_id])==null?void 0:B.nama)||"-"}</div>
          </td>
          <td>${A?g(A.full_name):'<span class="text-secondary">Belum Ditentukan</span>'}</td>
          <td><span class="badge badge-gray">${g(d.kelas||"-")}</span></td>
          <td><strong>${Z(d.hari)}</strong>, ${R(d.jam_mulai)} - ${R(d.jam_selesai)}</td>
          <td>${g(d.ruangan||"-")}</td>
          <td class="text-center">
            <span class="badge ${E}">${x} / ${d.kapasitas||0}</span>
          </td>
          ${D("admin")?`
            <td>
              <div class="table-actions">
                <button class="btn btn-ghost btn-icon btn-sm" data-action="edit-jdw" data-id="${d.id}" title="Edit">${_.edit}</button>
                <button class="btn btn-ghost btn-icon btn-sm" data-action="del-jdw" data-id="${d.id}" title="Hapus">${_.trash}</button>
              </div>
            </td>
          `:""}
        </tr>
      `}).join("")||'<tr><td colspan="8"><div class="empty-state"><div class="empty-state-title">Tidak ada jadwal kuliah ditemukan</div><div class="empty-state-desc">Sesuaikan filter atau tambahkan jadwal baru.</div></div></td></tr>';return`
      <div class="table-container">
        <div class="table-toolbar">
          <div class="table-search">
            ${_.search}
            <input type="text" id="jdw-search" placeholder="Cari matkul, dosen, ruangan..." value="${s}" />
          </div>
          <div class="table-filters">
            <select class="select-filter" id="jdw-filter-hari">
              <option value="">Semua Hari</option>
              <option value="senin" ${l==="senin"?"selected":""}>Senin</option>
              <option value="selasa" ${l==="selasa"?"selected":""}>Selasa</option>
              <option value="rabu" ${l==="rabu"?"selected":""}>Rabu</option>
              <option value="kamis" ${l==="kamis"?"selected":""}>Kamis</option>
              <option value="jumat" ${l==="jumat"?"selected":""}>Jumat</option>
              <option value="sabtu" ${l==="sabtu"?"selected":""}>Sabtu</option>
            </select>
            <select class="select-filter" id="jdw-filter-prodi">
              <option value="">Semua Prodi</option>
              ${w.map(d=>`<option value="${d.id}" ${n===d.id?"selected":""}>${g(d.nama)}</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Mata Kuliah</th>
                <th>Dosen Pengampu</th>
                <th>Kelas</th>
                <th>Waktu</th>
                <th>Ruangan</th>
                <th class="text-center">Kapasitas</th>
                ${D("admin")?'<th style="width:90px;">Aksi</th>':""}
              </tr>
            </thead>
            <tbody>${h}</tbody>
          </table>
        </div>
      </div>
    `}function o(m=null){if(!D("admin")){y.error("Akses Dibatasi","Hanya Administrator yang memiliki izin mengelola jadwal perkuliahan.");return}const $=i.getAll("mata_kuliah").sort((p,h)=>p.nama.localeCompare(h.nama)),c=i.getAll("dosen"),j=i.toMap("users"),w=m?i.getById("jadwal",m):null,I=`
      <form id="jdw-form">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Mata Kuliah <span class="required">*</span></label>
            <select class="form-control" name="mata_kuliah_id" required>
              <option value="">Pilih Mata Kuliah</option>
              ${$.map(p=>`<option value="${p.id}" ${(w==null?void 0:w.mata_kuliah_id)===p.id?"selected":""}>${p.kode} - ${g(p.nama)} (${p.sks} SKS)</option>`).join("")}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Dosen Pengampu</label>
            <select class="form-control" name="dosen_id">
              <option value="">-- Belum Ditentukan --</option>
              ${c.map(p=>{var h;return`<option value="${p.id}" ${(w==null?void 0:w.dosen_id)===p.id?"selected":""}>${g(((h=j[p.user_id])==null?void 0:h.full_name)||p.nidn)}</option>`}).join("")}
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Hari <span class="required">*</span></label>
            <select class="form-control" name="hari" required>
              <option value="senin" ${(w==null?void 0:w.hari)==="senin"?"selected":""}>Senin</option>
              <option value="selasa" ${(w==null?void 0:w.hari)==="selasa"?"selected":""}>Selasa</option>
              <option value="rabu" ${(w==null?void 0:w.hari)==="rabu"?"selected":""}>Rabu</option>
              <option value="kamis" ${(w==null?void 0:w.hari)==="kamis"?"selected":""}>Kamis</option>
              <option value="jumat" ${(w==null?void 0:w.hari)==="jumat"?"selected":""}>Jumat</option>
              <option value="sabtu" ${(w==null?void 0:w.hari)==="sabtu"?"selected":""}>Sabtu</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Kelas <span class="required">*</span></label>
            <input class="form-control" name="kelas" value="${g((w==null?void 0:w.kelas)||"A")}" placeholder="Contoh: TI-3A" required />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Jam Mulai <span class="required">*</span></label>
            <input class="form-control" name="jam_mulai" type="time" value="${(w==null?void 0:w.jam_mulai)||"08:00"}" required />
          </div>
          <div class="form-group">
            <label class="form-label">Jam Selesai <span class="required">*</span></label>
            <input class="form-control" name="jam_selesai" type="time" value="${(w==null?void 0:w.jam_selesai)||"10:30"}" required />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Ruangan <span class="required">*</span></label>
            <input class="form-control" name="ruangan" value="${g((w==null?void 0:w.ruangan)||"")}" placeholder="Contoh: R. 302 / Lab Komputer 1" required />
          </div>
          <div class="form-group">
            <label class="form-label">Kapasitas Mahasiswa</label>
            <input class="form-control" name="kapasitas" type="number" min="1" max="150" value="${(w==null?void 0:w.kapasitas)||35}" required />
          </div>
        </div>
      </form>
    `;Y({title:m?"Edit Jadwal Kuliah":"Tambah Jadwal Kuliah",body:I,size:"lg",footer:'<button class="btn btn-secondary" id="jdw-cancel">Batal</button><button class="btn btn-primary" id="jdw-save">Simpan Jadwal</button>'}),document.getElementById("jdw-cancel").addEventListener("click",N),document.getElementById("jdw-save").addEventListener("click",()=>{if(!D("admin")){y.error("Akses Dibatasi","Hanya Administrator yang memiliki izin menyimpan jadwal perkuliahan.");return}if(!a){y.error("Semester Tidak Aktif","Belum ada semester aktif untuk mengelola jadwal perkuliahan.");return}const p=Object.fromEntries(new FormData(document.getElementById("jdw-form"))),d=aa({mata_kuliah_id:{type:"string",required:!0,maxLength:50,label:"Mata Kuliah"},dosen_id:{type:"string",maxLength:50,label:"Dosen Pengampu"},hari:{type:"enum",allowed:["senin","selasa","rabu","kamis","jumat","sabtu"],required:!0,label:"Hari"},jam_mulai:{type:"time",required:!0,label:"Jam Mulai"},jam_selesai:{type:"time",required:!0,label:"Jam Selesai"},ruangan:{type:"string",required:!0,maxLength:50,label:"Ruangan",noInjection:!0},kelas:{type:"string",required:!0,maxLength:10,identifier:!0,label:"Kelas",noInjection:!0},kapasitas:{type:"number",integer:!0,min:1,max:200,default:35,label:"Kapasitas Mahasiswa"}},p);if(!d.valid){y.error("Validasi Gagal",d.errors[0]);return}const r=d.data;if(r.jam_mulai>=r.jam_selesai){y.error("Waktu Tidak Valid","Jam mulai harus lebih awal dari jam selesai.");return}const b=i.getAll("jadwal").filter(v=>v.semester_id===a.id&&v.hari===r.hari&&v.id!==m),A=b.find(v=>(v.ruangan||"").trim().toLowerCase()===r.ruangan.trim().toLowerCase()&&ya(v.jam_mulai,v.jam_selesai,r.jam_mulai,r.jam_selesai));if(A){const v=i.getById("mata_kuliah",A.mata_kuliah_id);y.error("Ruangan Bentrok",`Ruangan '${r.ruangan}' sudah dipakai untuk '${(v==null?void 0:v.nama)||"MK Lain"}' (${R(A.jam_mulai)}-${R(A.jam_selesai)}).`);return}if(r.dosen_id){const v=b.find(E=>E.dosen_id===r.dosen_id&&ya(E.jam_mulai,E.jam_selesai,r.jam_mulai,r.jam_selesai));if(v){const E=i.getById("mata_kuliah",v.mata_kuliah_id);y.error("Dosen Bentrok",`Dosen pengampu sudah dijadwalkan mengajar '${(E==null?void 0:E.nama)||"MK Lain"}' pada jam tersebut.`);return}}const x={mata_kuliah_id:r.mata_kuliah_id,dosen_id:r.dosen_id||null,semester_id:a==null?void 0:a.id,hari:r.hari,jam_mulai:r.jam_mulai,jam_selesai:r.jam_selesai,kelas:r.kelas.toUpperCase(),ruangan:r.ruangan,kapasitas:r.kapasitas};m?(i.update("jadwal",m,x),y.success("Diperbarui","Jadwal kuliah berhasil diperbarui.")):(i.create("jadwal",x),y.success("Berhasil Ditambahkan","Jadwal kuliah baru siap digunakan.")),N(),f()})}function f(){const m=document.getElementById("jdw-content");m&&(m.innerHTML=u(),k())}function k(){var m,$,c;(m=document.getElementById("jdw-search"))==null||m.addEventListener("input",ua(j=>{s=j.target.value,f()})),($=document.getElementById("jdw-filter-hari"))==null||$.addEventListener("change",j=>{l=j.target.value,f()}),(c=document.getElementById("jdw-filter-prodi"))==null||c.addEventListener("change",j=>{n=j.target.value,f()}),document.querySelectorAll('[data-action="edit-jdw"]').forEach(j=>j.addEventListener("click",()=>o(j.dataset.id))),document.querySelectorAll('[data-action="del-jdw"]').forEach(j=>j.addEventListener("click",()=>{if(!D("admin")){y.error("Akses Dibatasi","Hanya Administrator yang memiliki izin menghapus jadwal.");return}G({title:"Hapus Jadwal?",message:"Jadwal akan dihapus beserta pendaftaran KRS terkait.",onConfirm:()=>{const w=j.dataset.id;i.remove("jadwal",w),i.removeWhere("krs",I=>I.jadwal_id===w),i.removeWhere("nilai",I=>I.jadwal_id===w),i.removeWhere("presensi",I=>I.jadwal_id===w),y.success("Dihapus","Jadwal kuliah berhasil dihapus."),f()}})}))}return{html:`
      <div class="page-header">
        <div>
          <h1 class="page-title">Jadwal Perkuliahan</h1>
          <p class="page-subtitle">${a?`Semester Aktif: ${a.nama}`:"Tidak ada semester aktif"}</p>
        </div>
        ${D("admin")?`<button class="btn btn-primary" id="jdw-add">${_.plus} Tambah Jadwal</button>`:""}
      </div>
      <div id="jdw-content">${u()}</div>
    `,init(){var m;k(),(m=document.getElementById("jdw-add"))==null||m.addEventListener("click",()=>o())}}}async function Ee(){const a=F(),t=a==null?void 0:a.role,e=i.getActiveSemester();if(!e)return{html:'<div class="empty-state"><div class="empty-state-title">Semester Tidak Aktif</div><div class="empty-state-desc">Belum ada semester akademik yang diaktifkan oleh Administrator.</div></div>',init(){}};if(t==="mahasiswa"){let j=function(){const p=i.toMap("mata_kuliah"),h=i.toMap("jadwal"),d=i.toMap("dosen"),r=i.toMap("users"),b=i.getAll("krs"),A=b.filter(M=>M.mahasiswa_id===c.id&&M.semester_id===e.id),x=new Set(A.map(M=>M.jadwal_id)),v=A.reduce((M,L)=>{const K=h[L.jadwal_id],P=K?p[K.mata_kuliah_id]:null;return M+((P==null?void 0:P.sks)||0)},0),E=A.map(M=>{const L=h[M.jadwal_id],K=L?p[L.mata_kuliah_id]:null,P=L?d[L.dosen_id]:null,C=P?r[P.user_id]:null,H={disetujui:"badge-success",diajukan:"badge-warning",ditolak:"badge-danger"}[M.status]||"badge-gray";return`
          <tr>
            <td><strong>${(K==null?void 0:K.kode)||"-"}</strong></td>
            <td>
              <div style="font-weight:600;">${g((K==null?void 0:K.nama)||"-")}</div>
              <div class="text-secondary" style="font-size:12px;">Kelas ${(L==null?void 0:L.kelas)||"-"} · ${(L==null?void 0:L.ruangan)||"-"}</div>
            </td>
            <td class="text-center font-bold">${(K==null?void 0:K.sks)||"-"}</td>
            <td>${C?g(C.full_name):"-"}</td>
            <td>${L?Z(L.hari)+" "+R(L.jam_mulai)+"-"+R(L.jam_selesai):"-"}</td>
            <td><span class="badge ${H} badge-dot">${M.status}</span></td>
            <td>
              <button class="btn btn-sm btn-danger" data-action="drop-krs" data-id="${M.id}">Drop</button>
            </td>
          </tr>
        `}).join("")||'<tr><td colspan="7" class="text-center text-secondary" style="padding:28px;">Belum ada mata kuliah yang diambil semester ini.</td></tr>',S=i.getAll("jadwal").filter(M=>M.semester_id===e.id&&!x.has(M.id)).map(M=>{const L=p[M.mata_kuliah_id],K=d[M.dosen_id],P=K?r[K.user_id]:null,C=b.filter(O=>O.jadwal_id===M.id&&O.status==="disetujui").length,H=M.kapasitas&&C>=M.kapasitas;return`
          <tr>
            <td><strong>${(L==null?void 0:L.kode)||"-"}</strong></td>
            <td>
              <div style="font-weight:600;">${g((L==null?void 0:L.nama)||"-")}</div>
              <div class="text-secondary" style="font-size:12px;">Kelas ${M.kelas} · ${M.ruangan}</div>
            </td>
            <td class="text-center">${(L==null?void 0:L.sks)||"-"}</td>
            <td>${P?g(P.full_name):"-"}</td>
            <td>${Z(M.hari)} ${R(M.jam_mulai)}-${R(M.jam_selesai)}</td>
            <td class="text-center"><span class="badge ${H?"badge-danger":"badge-gray"}">${C} / ${M.kapasitas}</span></td>
            <td>
              <button class="btn btn-sm btn-primary" data-action="enroll-krs" data-jadwal="${M.id}" ${H?"disabled":""}>
                ${H?"Penuh":"Ambil"}
              </button>
            </td>
          </tr>
        `}).join("")||'<tr><td colspan="7" class="text-center text-secondary" style="padding:28px;">Tidak ada jadwal tambahan tersedia.</td></tr>';return`
        <div class="krs-summary">
          <div class="krs-summary-item">
            <div class="krs-summary-value">${v}</div>
            <div class="krs-summary-label">SKS Terambil</div>
          </div>
          <div class="krs-separator"></div>
          <div class="krs-summary-item">
            <div class="krs-summary-value">${A.length}</div>
            <div class="krs-summary-label">Mata Kuliah</div>
          </div>
          <div class="krs-separator"></div>
          <div class="krs-summary-item">
            <div class="krs-summary-value" style="color: ${24-v<0?"var(--danger)":"var(--gold)"};">${Math.max(0,24-v)}</div>
            <div class="krs-summary-label">Sisa Kuota SKS</div>
          </div>
        </div>

        <div class="card mb-6">
          <div class="card-header">
            <div>
              <h3 class="card-title">Mata Kuliah Rencana Studi Anda</h3>
              <p class="text-secondary" style="font-size:12px;margin-top:2px;">Mata kuliah berstatus diajukan akan ditinjau oleh Dosen Pembimbing Akademik / Admin.</p>
            </div>
          </div>
          <div class="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Kode</th>
                  <th>Mata Kuliah</th>
                  <th class="text-center">SKS</th>
                  <th>Dosen</th>
                  <th>Jadwal</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>${E}</tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Katalog Mata Kuliah Dibuka (${e.nama})</h3>
              <p class="text-secondary" style="font-size:12px;margin-top:2px;">Pilih kelas perkuliahan yang sesuai dengan rencana studi semester ini.</p>
            </div>
          </div>
          <div class="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Kode</th>
                  <th>Mata Kuliah</th>
                  <th class="text-center">SKS</th>
                  <th>Dosen</th>
                  <th>Jadwal</th>
                  <th class="text-center">Kapasitas</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>${S}</tbody>
            </table>
          </div>
        </div>
      `},w=function(){const p=document.getElementById("krs-content");p&&(p.innerHTML=j(),I())},I=function(){document.querySelectorAll('[data-action="enroll-krs"]').forEach(p=>p.addEventListener("click",()=>{const h=p.dataset.jadwal,d=i.getById("jadwal",h);if(!d){y.error("Jadwal Tidak Ditemukan","Sesi jadwal perkuliahan tidak valid.");return}const r=i.getById("mata_kuliah",d.mata_kuliah_id);if(!r){y.error("Mata Kuliah Tidak Ditemukan");return}if(i.getAll("krs").filter(B=>B.jadwal_id===h&&B.status!=="ditolak").length>=(d.kapasitas||35)){y.error("Kapasitas Penuh","Kuota kelas perkuliahan ini telah habis.");return}const A=i.getAll("krs").filter(B=>B.mahasiswa_id===c.id&&B.semester_id===e.id&&B.status!=="ditolak");if(A.some(B=>{const S=i.getById("jadwal",B.jadwal_id);return S&&S.mata_kuliah_id===d.mata_kuliah_id})){y.error("Sudah Terdaftar",`Anda sudah mengambil mata kuliah '${r.nama}' pada kelas lain.`);return}if(A.reduce((B,S)=>{const M=i.getById("jadwal",S.jadwal_id),L=M?i.getById("mata_kuliah",M.mata_kuliah_id):null;return B+((L==null?void 0:L.sks)||0)},0)+((r==null?void 0:r.sks)||0)>24){y.error("Batas SKS Terlampaui","Beban maksimal studi adalah 24 SKS per semester.");return}const E=A.find(B=>{const S=i.getById("jadwal",B.jadwal_id);return S&&S.hari===d.hari&&ya(S.jam_mulai,S.jam_selesai,d.jam_mulai,d.jam_selesai)});if(E){const B=i.getById("jadwal",E.jadwal_id),S=B?i.getById("mata_kuliah",B.mata_kuliah_id):null;y.error("Jadwal Bentrok",`Bentrok dengan jadwal '${(S==null?void 0:S.nama)||"Mata Kuliah"}' (${Z(B.hari)} ${R(B.jam_mulai)}-${R(B.jam_selesai)}).`);return}i.create("krs",{mahasiswa_id:c.id,jadwal_id:h,semester_id:e.id,status:"diajukan",created_at:new Date().toISOString()}),y.success("KRS Diajukan","Mata kuliah berhasil dimasukkan ke rencana studi."),w()})),document.querySelectorAll('[data-action="drop-krs"]').forEach(p=>p.addEventListener("click",()=>{const h=p.dataset.id,d=i.getById("krs",h);if(!d||d.mahasiswa_id!==c.id){y.error("Akses Ilegal","Anda tidak memiliki hak membatalkan rencana studi mahasiswa lain.");return}if(i.getAll("nilai").some(b=>b.jadwal_id===d.jadwal_id&&b.mahasiswa_id===c.id)){y.error("Aksi Ditolak","Mata kuliah yang telah memiliki nilai akhir tidak dapat dibatalkan.");return}G({title:"Drop Mata Kuliah?",message:"Mata kuliah ini akan dikeluarkan dari rencana studi Anda.",onConfirm:()=>{i.remove("krs",h),y.info("Di-drop","Mata kuliah telah dibatalkan."),w()}})}))};var k=j,m=w,$=I;const c=i.getAll("mahasiswa").find(p=>p.user_id===a.id);return c?{html:`
        <div class="page-header">
          <div>
            <h1 class="page-title">Kartu Rencana Studi (KRS)</h1>
            <p class="page-subtitle">Periode Akademik: ${e.nama}</p>
          </div>
        </div>
        <div id="krs-content">${j()}</div>
      `,init(){I()}}:{html:'<div class="empty-state"><div class="empty-state-title">Profil Mahasiswa Tidak Ditemukan</div><div class="empty-state-desc">Akun ini belum memiliki relasi data mahasiswa aktif.</div></div>',init(){}}}let l="",n="",s="";function u(){const c=i.toMap("mata_kuliah"),j=i.toMap("jadwal"),w=i.toMap("dosen"),I=i.toMap("users"),p=i.toMap("mahasiswa"),h=i.toMap("prodi"),d=i.getAll("prodi");let r=i.getAll("krs").filter(S=>S.semester_id===e.id);if(t==="dosen"){const S=i.getAll("dosen").find(M=>M.user_id===a.id);S&&(r=r.filter(M=>{var K;const L=j[M.jadwal_id];return(L==null?void 0:L.dosen_id)===S.id||((K=p[M.mahasiswa_id])==null?void 0:K.prodi_id)===S.prodi_id}))}const b=r.length,A=r.filter(S=>S.status==="diajukan").length,x=r.filter(S=>S.status==="disetujui").length,v=r.filter(S=>S.status==="ditolak").length;let E=r;if(l&&(E=E.filter(S=>S.status===l)),n&&(E=E.filter(S=>{var M;return((M=p[S.mahasiswa_id])==null?void 0:M.prodi_id)===n})),s){const S=s.toLowerCase();E=E.filter(M=>{const L=p[M.mahasiswa_id],K=L?I[L.user_id]:null,P=j[M.jadwal_id],C=P?c[P.mata_kuliah_id]:null;return((K==null?void 0:K.full_name)||"").toLowerCase().includes(S)||((L==null?void 0:L.nim)||"").toLowerCase().includes(S)||((C==null?void 0:C.nama)||"").toLowerCase().includes(S)})}E.sort((S,M)=>new Date(M.created_at||0)-new Date(S.created_at||0));const B=E.map(S=>{var ia;const M=p[S.mahasiswa_id],L=M?I[M.user_id]:null,K=(L==null?void 0:L.full_name)||"-",P=j[S.jadwal_id],C=P?c[P.mata_kuliah_id]:null,H=P?w[P.dosen_id]:null,O=H?I[H.user_id]:null,ma={disetujui:"badge-success",diajukan:"badge-warning",ditolak:"badge-danger"}[S.status]||"badge-gray";return`
        <tr>
          <td>
            <div class="flex items-center gap-3">
              <div class="avatar" style="background:${W(K)}">${U(K)}</div>
              <div>
                <div style="font-weight:600;">${g(K)}</div>
                <div class="text-secondary" style="font-size:12px;">NIM: ${(M==null?void 0:M.nim)||"-"} · ${((ia=h[M==null?void 0:M.prodi_id])==null?void 0:ia.nama)||"-"}</div>
              </div>
            </div>
          </td>
          <td>
            <div style="font-weight:600;">${g((C==null?void 0:C.nama)||"-")}</div>
            <div class="text-secondary" style="font-size:12px;">${(C==null?void 0:C.kode)||"-"} · Kelas ${(P==null?void 0:P.kelas)||"-"} (${(C==null?void 0:C.sks)||0} SKS)</div>
          </td>
          <td>${O?g(O.full_name):"-"}</td>
          <td>${ba(S.created_at)}</td>
          <td><span class="badge ${ma} badge-dot">${S.status}</span></td>
          <td>
            <div class="table-actions">
              ${S.status!=="disetujui"?`<button class="btn btn-sm btn-primary" data-action="approve-krs" data-id="${S.id}">Setujui</button>`:""}
              ${S.status!=="ditolak"?`<button class="btn btn-sm btn-danger" data-action="reject-krs" data-id="${S.id}">Tolak</button>`:""}
            </div>
          </td>
        </tr>
      `}).join("")||'<tr><td colspan="6"><div class="empty-state"><div class="empty-state-title">Tidak ada pengajuan KRS</div><div class="empty-state-desc">Belum ada pengajuan mahasiswa sesuai filter saat ini.</div></div></td></tr>';return`
      <div class="krs-summary mb-6">
        <div class="krs-summary-item">
          <div class="krs-summary-value" style="color:var(--text-primary);">${b}</div>
          <div class="krs-summary-label">Total Pengajuan</div>
        </div>
        <div class="krs-separator"></div>
        <div class="krs-summary-item">
          <div class="krs-summary-value" style="color:var(--warning);">${A}</div>
          <div class="krs-summary-label">Menunggu Verifikasi</div>
        </div>
        <div class="krs-separator"></div>
        <div class="krs-summary-item">
          <div class="krs-summary-value" style="color:var(--success);">${x}</div>
          <div class="krs-summary-label">Telah Disetujui</div>
        </div>
        <div class="krs-separator"></div>
        <div class="krs-summary-item">
          <div class="krs-summary-value" style="color:var(--danger);">${v}</div>
          <div class="krs-summary-label">Ditolak</div>
        </div>
      </div>

      <div class="table-container">
        <div class="table-toolbar">
          <div class="table-search">
            ${_.search}
            <input type="text" id="staff-krs-search" placeholder="Cari nama, NIM, atau matkul..." value="${s}" />
          </div>
          <div class="table-filters">
            <select class="select-filter" id="staff-krs-filter-status">
              <option value="">Semua Status</option>
              <option value="diajukan" ${l==="diajukan"?"selected":""}>Menunggu Verifikasi</option>
              <option value="disetujui" ${l==="disetujui"?"selected":""}>Disetujui</option>
              <option value="ditolak" ${l==="ditolak"?"selected":""}>Ditolak</option>
            </select>
            <select class="select-filter" id="staff-krs-filter-prodi">
              <option value="">Semua Program Studi</option>
              ${d.map(S=>`<option value="${S.id}" ${n===S.id?"selected":""}>${g(S.nama)}</option>`).join("")}
            </select>
            ${A>0?`<button class="btn btn-secondary btn-sm" id="btn-approve-all">${_.check} Setujui Semua Menunggu (${A})</button>`:""}
          </div>
        </div>
        <div class="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Mahasiswa</th>
                <th>Mata Kuliah Diajukan</th>
                <th>Dosen Pengampu</th>
                <th>Waktu Pengajuan</th>
                <th>Status</th>
                <th style="width:160px;">Aksi Verifikasi</th>
              </tr>
            </thead>
            <tbody>${B}</tbody>
          </table>
        </div>
      </div>
    `}function o(){const c=document.getElementById("krs-content");c&&(c.innerHTML=u(),f())}function f(){var c,j,w,I;(c=document.getElementById("staff-krs-search"))==null||c.addEventListener("input",ua(p=>{s=p.target.value,o()})),(j=document.getElementById("staff-krs-filter-status"))==null||j.addEventListener("change",p=>{l=p.target.value,o()}),(w=document.getElementById("staff-krs-filter-prodi"))==null||w.addEventListener("change",p=>{n=p.target.value,o()}),(I=document.getElementById("btn-approve-all"))==null||I.addEventListener("click",()=>{if(!D("admin","dosen")){y.error("Akses Dibatasi","Hanya Pengajar atau Administrator yang berwenang memverifikasi KRS.");return}G({title:"Setujui Semua KRS Menunggu?",message:"Semua pengajuan KRS yang masih dalam status menunggu verifikasi akan disetujui.",onConfirm:()=>{let p=i.getAll("krs").filter(h=>h.semester_id===e.id&&h.status==="diajukan");if(t==="dosen"){const h=i.getAll("dosen").find(r=>r.user_id===a.id),d=new Set(i.getAll("jadwal").filter(r=>r.dosen_id===(h==null?void 0:h.id)).map(r=>r.id));p=p.filter(r=>d.has(r.jadwal_id))}p.forEach(h=>i.update("krs",h.id,{status:"disetujui"})),y.success("Persetujuan Masal Berhasil",`${p.length} KRS mahasiswa telah disetujui.`),o()}})}),document.querySelectorAll('[data-action="approve-krs"]').forEach(p=>p.addEventListener("click",()=>{if(!D("admin","dosen")){y.error("Akses Dibatasi","Hanya Pengajar atau Administrator yang berwenang memverifikasi KRS.");return}const h=p.dataset.id,d=i.getById("krs",h);if(t==="dosen"){const r=i.getAll("dosen").find(A=>A.user_id===a.id),b=i.getById("jadwal",d==null?void 0:d.jadwal_id);if(b&&b.dosen_id&&b.dosen_id!==(r==null?void 0:r.id)){y.error("Akses Dibatasi","Anda hanya memiliki izin memverifikasi kelas yang Anda ampu.");return}}i.update("krs",h,{status:"disetujui"}),y.success("KRS Disetujui","Mahasiswa resmi terdaftar di kelas perkuliahan ini."),o()})),document.querySelectorAll('[data-action="reject-krs"]').forEach(p=>p.addEventListener("click",()=>{if(!D("admin","dosen")){y.error("Akses Dibatasi","Hanya Pengajar atau Administrator yang berwenang memverifikasi KRS.");return}const h=p.dataset.id,d=i.getById("krs",h);if(t==="dosen"){const r=i.getAll("dosen").find(A=>A.user_id===a.id),b=i.getById("jadwal",d==null?void 0:d.jadwal_id);if(b&&b.dosen_id&&b.dosen_id!==(r==null?void 0:r.id)){y.error("Akses Dibatasi","Anda hanya memiliki izin menolak kelas yang Anda ampu.");return}}i.update("krs",h,{status:"ditolak"}),y.info("KRS Ditolak","Status pengajuan telah diubah menjadi ditolak."),o()}))}return{html:`
      <div class="page-header">
        <div>
          <h1 class="page-title">Verifikasi Kartu Rencana Studi (KRS)</h1>
          <p class="page-subtitle">Periode Akademik: ${e.nama}</p>
        </div>
      </div>
      <div id="krs-content">${u()}</div>
    `,init(){f()}}}async function Le(){const a=F(),t=a.role,e=i.getActiveSemester();if(t==="mahasiswa"){let $=function(){const c=i.toMap("mata_kuliah"),j=i.toMap("jadwal"),w=i.toMap("semester"),I=i.getAll("nilai").filter(b=>b.mahasiswa_id===m.id);let p=0,h=0;I.forEach(b=>{const A=j[b.jadwal_id],x=A?c[A.mata_kuliah_id]:null;x&&b.huruf&&(p+=(b.bobot||0)*x.sks,h+=x.sks)});const d=h>0?p/h:0,r=I.map(b=>{const A=j[b.jadwal_id],x=A?c[A.mata_kuliah_id]:null,v=A?w[A.semester_id]:null;return`
          <tr>
            <td>${g((v==null?void 0:v.nama)||"-")}</td>
            <td><strong>${(x==null?void 0:x.kode)||"-"}</strong></td>
            <td>${g((x==null?void 0:x.nama)||"-")}</td>
            <td class="text-center font-bold">${(x==null?void 0:x.sks)||"-"}</td>
            <td class="text-center">${b.tugas??"-"}</td>
            <td class="text-center">${b.uts??"-"}</td>
            <td class="text-center">${b.uas??"-"}</td>
            <td class="text-center font-bold">${b.nilai_akhir!==void 0?b.nilai_akhir.toFixed(1):"-"}</td>
            <td class="text-center"><span class="grade-${b.huruf}">${b.huruf||"-"}</span></td>
            <td class="text-center font-bold">${b.bobot!==void 0?b.bobot.toFixed(1):"-"}</td>
          </tr>
        `}).join("")||'<tr><td colspan="10" class="text-center text-secondary" style="padding:28px;">Belum ada riwayat nilai akademik.</td></tr>';return`
        <div class="transkrip-header">
          <div class="transkrip-stat">
            <div class="transkrip-stat-value ipk" data-count="${d.toFixed(2)}" data-float="true">0</div>
            <div class="transkrip-stat-label">Indeks Prestasi Kumulatif (IPK)</div>
          </div>
          <div class="transkrip-stat">
            <div class="transkrip-stat-value" data-count="${h}">0</div>
            <div class="transkrip-stat-label">Total SKS Diperoleh</div>
          </div>
          <div class="transkrip-stat">
            <div class="transkrip-stat-value" data-count="${I.length}">0</div>
            <div class="transkrip-stat-label">Mata Kuliah Selesai</div>
          </div>
        </div>
        <div class="table-container">
          <div class="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Semester</th>
                  <th>Kode</th>
                  <th>Mata Kuliah</th>
                  <th class="text-center">SKS</th>
                  <th class="text-center">Tugas (30%)</th>
                  <th class="text-center">UTS (30%)</th>
                  <th class="text-center">UAS (40%)</th>
                  <th class="text-center">Nilai Akhir</th>
                  <th class="text-center">Huruf</th>
                  <th class="text-center">Bobot</th>
                </tr>
              </thead>
              <tbody>${r}</tbody>
            </table>
          </div>
        </div>
      `};var k=$;const m=i.getAll("mahasiswa").find(c=>c.user_id===a.id);return m?{html:`
        <div class="page-header">
          <div>
            <h1 class="page-title">Transkrip & Rekap Nilai</h1>
            <p class="page-subtitle">Rekam jejak evaluasi akademik mahasiswa</p>
          </div>
        </div>
        <div id="nilai-content">${$()}</div>
      `,init(){document.querySelectorAll("[data-count]").forEach(c=>{const j=parseFloat(c.dataset.count);isNaN(j)||Ba(c,j)})}}:{html:'<div class="empty-state"><div class="empty-state-title">Profil Mahasiswa Tidak Ditemukan</div></div>',init(){}}}let l="",n="";function s(){const m=i.toMap("mata_kuliah"),$=i.toMap("jadwal"),c=i.toMap("users"),j=i.toMap("mahasiswa"),w=i.toMap("prodi");let I=i.getAll("jadwal").filter(d=>d.semester_id===(e==null?void 0:e.id));if(t==="dosen"){const d=i.getAll("dosen").find(r=>r.user_id===a.id);d&&(I=I.filter(r=>r.dosen_id===d.id))}let p=i.getAll("nilai");if(l)p=p.filter(d=>d.jadwal_id===l);else if(t==="dosen"){const d=new Set(I.map(r=>r.id));p=p.filter(r=>d.has(r.jadwal_id))}if(n){const d=n.toLowerCase();p=p.filter(r=>{const b=j[r.mahasiswa_id],A=b?c[b.user_id]:null;return((A==null?void 0:A.full_name)||"").toLowerCase().includes(d)||((b==null?void 0:b.nim)||"").toLowerCase().includes(d)})}const h=p.map(d=>{var E;const r=j[d.mahasiswa_id],b=r?c[r.user_id]:null,A=(b==null?void 0:b.full_name)||"-",x=$[d.jadwal_id],v=x?m[x.mata_kuliah_id]:null;return`
        <tr>
          <td>
            <div class="flex items-center gap-3">
              <div class="avatar" style="background:${W(A)}">${U(A)}</div>
              <div>
                <div style="font-weight:600;">${g(A)}</div>
                <div class="text-secondary" style="font-size:12px;">NIM: ${(r==null?void 0:r.nim)||"-"} · ${((E=w[r==null?void 0:r.prodi_id])==null?void 0:E.nama)||"-"}</div>
              </div>
            </div>
          </td>
          <td>
            <div style="font-weight:600;">${g((v==null?void 0:v.nama)||"-")}</div>
            <div class="text-secondary" style="font-size:12px;">${(v==null?void 0:v.kode)||"-"} · Kelas ${(x==null?void 0:x.kelas)||"-"}</div>
          </td>
          <td class="text-center">${d.tugas??"-"}</td>
          <td class="text-center">${d.uts??"-"}</td>
          <td class="text-center">${d.uas??"-"}</td>
          <td class="text-center font-bold">${d.nilai_akhir!==void 0?d.nilai_akhir.toFixed(1):"-"}</td>
          <td class="text-center"><span class="grade-${d.huruf}">${d.huruf||"-"}</span></td>
          <td class="text-center font-bold">${d.bobot!==void 0?d.bobot.toFixed(1):"-"}</td>
          <td>
            <div class="table-actions">
              <button class="btn btn-ghost btn-icon btn-sm" data-action="edit-nilai" data-id="${d.id}" title="Edit">${_.edit}</button>
              <button class="btn btn-ghost btn-icon btn-sm" data-action="del-nilai" data-id="${d.id}" title="Hapus">${_.trash}</button>
            </div>
          </td>
        </tr>
      `}).join("")||'<tr><td colspan="9"><div class="empty-state"><div class="empty-state-title">Belum ada input nilai</div><div class="empty-state-desc">Pilih kelas perkuliahan lalu klik "Input Nilai Baru".</div></div></td></tr>';return`
      <div class="table-container">
        <div class="table-toolbar">
          <div class="table-search">
            ${_.search}
            <input type="text" id="staff-nilai-search" placeholder="Cari nama atau NIM mahasiswa..." value="${n}" />
          </div>
          <div class="table-filters">
            <select class="select-filter" id="staff-nilai-filter-jadwal">
              <option value="">Semua Mata Kuliah / Kelas</option>
              ${I.map(d=>{const r=m[d.mata_kuliah_id];return`<option value="${d.id}" ${l===d.id?"selected":""}>${(r==null?void 0:r.kode)||""} - ${g((r==null?void 0:r.nama)||"")} (Kls ${d.kelas})</option>`}).join("")}
            </select>
          </div>
        </div>
        <div class="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Mahasiswa</th>
                <th>Mata Kuliah & Kelas</th>
                <th class="text-center">Tugas (30%)</th>
                <th class="text-center">UTS (30%)</th>
                <th class="text-center">UAS (40%)</th>
                <th class="text-center">Nilai Akhir</th>
                <th class="text-center">Huruf</th>
                <th class="text-center">Bobot</th>
                <th style="width:90px;">Aksi</th>
              </tr>
            </thead>
            <tbody>${h}</tbody>
          </table>
        </div>
      </div>
    `}function u(m=null){const $=m?i.getById("nilai",m):null,c=i.toMap("mata_kuliah"),j=i.toMap("users");let w=i.getAll("jadwal").filter(v=>v.semester_id===(e==null?void 0:e.id));if(t==="dosen"){const v=i.getAll("dosen").find(E=>E.user_id===a.id);v&&(w=w.filter(E=>E.dosen_id===v.id))}const I=i.getAll("mahasiswa").map(v=>{var E;return{id:v.id,name:((E=j[v.user_id])==null?void 0:E.full_name)||v.nim,nim:v.nim}}).sort((v,E)=>v.name.localeCompare(E.name)),p=($==null?void 0:$.tugas)??80,h=($==null?void 0:$.uts)??80,d=($==null?void 0:$.uas)??80,r=fa(p,h,d),b=ga(r),A=`
      <form id="nilai-form">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Kelas / Mata Kuliah <span class="required">*</span></label>
            <select class="form-control" name="jadwal_id" id="modal-nilai-jadwal" ${$?"disabled":""} required>
              <option value="">Pilih Jadwal Perkuliahan</option>
              ${w.map(v=>{const E=c[v.mata_kuliah_id],B=($==null?void 0:$.jadwal_id)===v.id||!$&&l===v.id?"selected":"";return`<option value="${v.id}" ${B}>${(E==null?void 0:E.kode)||""} - ${g((E==null?void 0:E.nama)||"")} (Kls ${v.kelas})</option>`}).join("")}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Mahasiswa <span class="required">*</span></label>
            <select class="form-control" name="mahasiswa_id" id="modal-nilai-mhs" ${$?"disabled":""} required>
              <option value="">Pilih Mahasiswa</option>
              ${I.map(v=>`<option value="${v.id}" ${($==null?void 0:$.mahasiswa_id)===v.id?"selected":""}>${g(v.name)} (${v.nim})</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Nilai Tugas (30%)</label>
            <input class="form-control" id="val-tugas" name="tugas" type="number" min="0" max="100" step="0.5" value="${p}" required />
          </div>
          <div class="form-group">
            <label class="form-label">Nilai UTS (30%)</label>
            <input class="form-control" id="val-uts" name="uts" type="number" min="0" max="100" step="0.5" value="${h}" required />
          </div>
          <div class="form-group">
            <label class="form-label">Nilai UAS (40%)</label>
            <input class="form-control" id="val-uas" name="uas" type="number" min="0" max="100" step="0.5" value="${d}" required />
          </div>
        </div>
        <div class="grade-preview-card">
          <div class="grade-preview-item">
            <div class="val" id="prev-na">${r.toFixed(1)}</div>
            <div class="lbl">Nilai Akhir</div>
          </div>
          <div class="grade-preview-item">
            <div class="val" id="prev-huruf" style="color:var(--success);">${b.huruf}</div>
            <div class="lbl">Grade Huruf</div>
          </div>
          <div class="grade-preview-item">
            <div class="val" id="prev-bobot">${b.bobot.toFixed(1)}</div>
            <div class="lbl">Bobot SKS</div>
          </div>
        </div>
      </form>
    `;Y({title:$?"Edit Nilai Mahasiswa":"Input Nilai Mahasiswa",body:A,size:"lg",footer:'<button class="btn btn-secondary" id="modal-nilai-cancel">Batal</button><button class="btn btn-primary" id="modal-nilai-save">Simpan Nilai</button>'});function x(){var C,H,O;const v=parseFloat(((C=document.getElementById("val-tugas"))==null?void 0:C.value)||0),E=parseFloat(((H=document.getElementById("val-uts"))==null?void 0:H.value)||0),B=parseFloat(((O=document.getElementById("val-uas"))==null?void 0:O.value)||0),S=fa(v,E,B),M=ga(S),L=document.getElementById("prev-na"),K=document.getElementById("prev-huruf"),P=document.getElementById("prev-bobot");L&&(L.textContent=S.toFixed(1)),K&&(K.textContent=M.huruf),P&&(P.textContent=M.bobot.toFixed(1))}["val-tugas","val-uts","val-uas"].forEach(v=>{var E;(E=document.getElementById(v))==null||E.addEventListener("input",x)}),document.getElementById("modal-nilai-cancel").addEventListener("click",N),document.getElementById("modal-nilai-save").addEventListener("click",()=>{var O,ma,ia,ja,Sa;const v={jadwal_id:$?$.jadwal_id:(O=document.getElementById("modal-nilai-jadwal"))==null?void 0:O.value,mahasiswa_id:$?$.mahasiswa_id:(ma=document.getElementById("modal-nilai-mhs"))==null?void 0:ma.value,tugas:(ia=document.getElementById("val-tugas"))==null?void 0:ia.value,uts:(ja=document.getElementById("val-uts"))==null?void 0:ja.value,uas:(Sa=document.getElementById("val-uas"))==null?void 0:Sa.value},B=aa({jadwal_id:{type:"string",required:!0,maxLength:50,label:"Mata Kuliah"},mahasiswa_id:{type:"string",required:!0,maxLength:50,label:"Mahasiswa"},tugas:{type:"number",min:0,max:100,default:0,label:"Nilai Tugas"},uts:{type:"number",min:0,max:100,default:0,label:"Nilai UTS"},uas:{type:"number",min:0,max:100,default:0,label:"Nilai UAS"}},v);if(!B.valid){y.error("Validasi Gagal",B.errors[0]);return}const{jadwal_id:S,mahasiswa_id:M,tugas:L,uts:K,uas:P}=B.data;if(!D("admin","dosen")){y.error("Akses Dibatasi","Hanya Pengajar atau Administrator yang berwenang mengelola nilai.");return}if(D("dosen")&&!D("admin")){const ea=i.getAll("dosen").find(Ja=>Ja.user_id===a.id),ta=i.getById("jadwal",S);if(ta&&ta.dosen_id&&ta.dosen_id!==(ea==null?void 0:ea.id)){y.error("Akses Dibatasi","Anda hanya memiliki izin menginput nilai untuk kelas yang Anda ampu.");return}}const C=fa(L,K,P),H=ga(C);if($)i.update("nilai",$.id,{tugas:L,uts:K,uas:P,nilai_akhir:Math.round(C*10)/10,huruf:H.huruf,bobot:H.bobot,updated_at:new Date().toISOString()}),y.success("Nilai Diperbarui","Nilai mahasiswa berhasil diupdate.");else{const ea=i.getAll("nilai").find(ta=>ta.jadwal_id===S&&ta.mahasiswa_id===M);ea?(i.update("nilai",ea.id,{tugas:L,uts:K,uas:P,nilai_akhir:Math.round(C*10)/10,huruf:H.huruf,bobot:H.bobot,updated_at:new Date().toISOString()}),y.success("Nilai Diperbarui","Nilai mahasiswa yang sudah ada berhasil diperbarui.")):(i.create("nilai",{jadwal_id:S,mahasiswa_id:M,tugas:L,uts:K,uas:P,nilai_akhir:Math.round(C*10)/10,huruf:H.huruf,bobot:H.bobot,created_at:new Date().toISOString()}),y.success("Nilai Disimpan","Nilai baru mahasiswa berhasil ditambahkan."))}N(),o()})}function o(){const m=document.getElementById("nilai-content");m&&(m.innerHTML=s(),f())}function f(){var m,$;(m=document.getElementById("staff-nilai-search"))==null||m.addEventListener("input",ua(c=>{n=c.target.value,o()})),($=document.getElementById("staff-nilai-filter-jadwal"))==null||$.addEventListener("change",c=>{l=c.target.value,o()}),document.querySelectorAll('[data-action="edit-nilai"]').forEach(c=>c.addEventListener("click",()=>{if(!D("admin","dosen")){y.error("Akses Dibatasi");return}u(c.dataset.id)})),document.querySelectorAll('[data-action="del-nilai"]').forEach(c=>c.addEventListener("click",()=>{if(!D("admin","dosen")){y.error("Akses Dibatasi","Hanya Pengajar atau Administrator yang berwenang menghapus nilai.");return}const j=c.dataset.id,w=i.getById("nilai",j);if(D("dosen")&&!D("admin")){const I=i.getAll("dosen").find(h=>h.user_id===a.id),p=i.getById("jadwal",w==null?void 0:w.jadwal_id);if(p&&p.dosen_id&&p.dosen_id!==(I==null?void 0:I.id)){y.error("Akses Dibatasi","Anda hanya memiliki izin menghapus nilai untuk kelas yang Anda ampu.");return}}G({title:"Hapus Nilai?",message:"Rekaman nilai mahasiswa ini akan dihapus permanen.",onConfirm:()=>{i.remove("nilai",j),y.success("Dihapus","Rekaman nilai berhasil dihapus."),o()}})}))}return{html:`
      <div class="page-header">
        <div>
          <h1 class="page-title">Pengelolaan Nilai Mahasiswa</h1>
          <p class="page-subtitle">${e?`Semester: ${e.nama}`:"Manajemen evaluasi akademik"}</p>
        </div>
        <button class="btn btn-primary" id="btn-add-nilai">${_.plus} Input Nilai Baru</button>
      </div>
      <div id="nilai-content">${s()}</div>
    `,init(){var m;f(),(m=document.getElementById("btn-add-nilai"))==null||m.addEventListener("click",()=>u())}}}async function Ie(){var $;const a=F(),t=a.role,e=i.getActiveSemester();if(t==="mahasiswa"){let j=function(){const w=i.toMap("mata_kuliah"),I=i.toMap("jadwal"),p=i.getAll("krs").filter(r=>r.mahasiswa_id===c.id&&r.semester_id===(e==null?void 0:e.id)&&r.status==="disetujui"),h=i.getAll("presensi").filter(r=>r.mahasiswa_id===c.id);return p.map(r=>{const b=I[r.jadwal_id],A=b?w[b.mata_kuliah_id]:null,x=h.filter(M=>M.jadwal_id===r.jadwal_id),v=x.filter(M=>M.status==="hadir").length,E=x.length||1,B=Math.round(v/E*100);let S="";for(let M=1;M<=16;M++){const L=x.find(P=>P.pertemuan_ke===M),K=L?L.status:"empty";S+=`<div class="presensi-cell ${K}" title="Pertemuan ${M}: ${L?L.status.toUpperCase():"Belum Terlaksana"}">${M}</div>`}return`
          <div class="card mb-4">
            <div class="card-header">
              <div>
                <h3 class="card-title">${g((A==null?void 0:A.nama)||"-")}</h3>
                <p class="text-secondary" style="font-size:12px;margin-top:2px;">Kelas ${(b==null?void 0:b.kelas)||"-"} · ${(A==null?void 0:A.kode)||"-"} · Hadir ${v} dari ${x.length} Pertemuan</p>
              </div>
              <span class="badge ${B>=75?"badge-success":"badge-danger"} badge-dot">${B}% Kehadiran</span>
            </div>
            <div class="presensi-grid">${S}</div>
          </div>
        `}).join("")||'<div class="empty-state"><div class="empty-state-title">Belum Ada Kelas Aktif</div><div class="empty-state-desc">Presensi akan muncul setelah KRS Anda disetujui.</div></div>'};var m=j;const c=i.getAll("mahasiswa").find(w=>w.user_id===a.id);return c?{html:`
        <div class="page-header">
          <div>
            <h1 class="page-title">Presensi & Kehadiran Perkuliahan</h1>
            <p class="page-subtitle">${e?`Semester: ${e.nama}`:"Rekap Kehadiran"}</p>
          </div>
        </div>
        <div id="presensi-content">${j()}</div>
      `,init(){}}:{html:'<div class="empty-state"><div class="empty-state-title">Profil Mahasiswa Tidak Ditemukan</div></div>',init(){}}}let l=i.getAll("jadwal").filter(c=>c.semester_id===(e==null?void 0:e.id));if(t==="dosen"){const c=i.getAll("dosen").find(j=>j.user_id===a.id);c&&(l=l.filter(j=>j.dosen_id===c.id))}let n=(($=l[0])==null?void 0:$.id)||"",s=1,u=new Date().toISOString().split("T")[0];function o(){const c=i.toMap("mata_kuliah"),j=i.toMap("users"),w=i.toMap("mahasiswa"),I=i.toMap("prodi");!n&&l.length>0&&(n=l[0].id);const p=i.getById("jadwal",n);p&&c[p.mata_kuliah_id];const d=i.getAll("krs").filter(v=>v.jadwal_id===n&&v.status==="disetujui").map(v=>w[v.mahasiswa_id]).filter(Boolean),r=i.getAll("presensi").filter(v=>v.jadwal_id===n&&v.pertemuan_ke===s),b={};r.forEach(v=>{b[v.mahasiswa_id]=v.status});const A=d.map(v=>{var K;const E=j[v.user_id],B=(E==null?void 0:E.full_name)||v.nim,S=b[v.id]||"hadir",M=i.getAll("presensi").filter(P=>P.jadwal_id===n&&P.mahasiswa_id===v.id),L=M.filter(P=>P.status==="hadir").length;return`
        <tr>
          <td>
            <div class="flex items-center gap-3">
              <div class="avatar" style="background:${W(B)}">${U(B)}</div>
              <div>
                <div style="font-weight:600;">${g(B)}</div>
                <div class="text-secondary" style="font-size:12px;">NIM: ${v.nim} · ${((K=I[v.prodi_id])==null?void 0:K.nama)||"-"}</div>
              </div>
            </div>
          </td>
          <td>
            <div class="attendance-toggle-group" data-mhs="${v.id}">
              <button type="button" class="attendance-chip ${S==="hadir"?"selected-hadir":""}" data-status="hadir">Hadir</button>
              <button type="button" class="attendance-chip ${S==="izin"?"selected-izin":""}" data-status="izin">Izin</button>
              <button type="button" class="attendance-chip ${S==="sakit"?"selected-sakit":""}" data-status="sakit">Sakit</button>
              <button type="button" class="attendance-chip ${S==="alpa"?"selected-alpa":""}" data-status="alpa">Alpa</button>
            </div>
          </td>
          <td class="text-center font-bold">
            <span class="badge badge-gray">${L} / ${M.length||0} Pertemuan</span>
          </td>
        </tr>
      `}).join("")||'<tr><td colspan="3"><div class="empty-state"><div class="empty-state-title">Belum Ada Mahasiswa Terdaftar</div><div class="empty-state-desc">Pastikan KRS mahasiswa untuk kelas ini sudah disetujui.</div></div></td></tr>';let x="";for(let v=1;v<=16;v++)x+=`<option value="${v}" ${s===v?"selected":""}>Pertemuan ke-${v}</option>`;return`
      <div class="card mb-6">
        <div class="card-header">
          <div>
            <h3 class="card-title">Sesi Perkuliahan</h3>
            <p class="text-secondary" style="font-size:12px;margin-top:2px;">Pilih mata kuliah, kelas, dan nomor pertemuan untuk mencatat presensi.</p>
          </div>
          ${d.length>0?`<button class="btn btn-secondary btn-sm" id="btn-mark-all-hadir">${_.check} Tandai Semua Hadir</button>`:""}
        </div>
        <div class="form-row" style="margin-bottom:0;">
          <div class="form-group" style="flex:2;">
            <label class="form-label">Kelas / Mata Kuliah</label>
            <select class="form-control" id="staff-presensi-jadwal">
              ${l.map(v=>{const E=c[v.mata_kuliah_id];return`<option value="${v.id}" ${n===v.id?"selected":""}>${(E==null?void 0:E.kode)||""} - ${g((E==null?void 0:E.nama)||"")} (Kls ${v.kelas}) · ${Z(v.hari)}</option>`}).join("")}
            </select>
          </div>
          <div class="form-group" style="flex:1;">
            <label class="form-label">Pertemuan Ke</label>
            <select class="form-control" id="staff-presensi-pertemuan">
              ${x}
            </select>
          </div>
          <div class="form-group" style="flex:1;">
            <label class="form-label">Tanggal Kuliah</label>
            <input class="form-control" id="staff-presensi-tanggal" type="date" value="${u}" />
          </div>
        </div>
      </div>

      <div class="table-container">
        <div class="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Mahasiswa Terdaftar (${d.length})</th>
                <th>Status Kehadiran</th>
                <th class="text-center">Riwayat Kehadiran</th>
              </tr>
            </thead>
            <tbody>${A}</tbody>
          </table>
        </div>
        ${d.length>0?`
          <div style="padding:var(--space-4);background:#f8fafc;border-top:1px solid var(--border);display:flex;justify-content:flex-end;">
            <button class="btn btn-primary btn-lg" id="btn-save-presensi">
              ${_.check} Simpan Presensi Pertemuan ke-${s}
            </button>
          </div>
        `:""}
      </div>
    `}function f(){const c=document.getElementById("presensi-content");c&&(c.innerHTML=o(),k())}function k(){var c,j,w,I,p;(c=document.getElementById("staff-presensi-jadwal"))==null||c.addEventListener("change",h=>{n=h.target.value,f()}),(j=document.getElementById("staff-presensi-pertemuan"))==null||j.addEventListener("change",h=>{s=parseInt(h.target.value),f()}),(w=document.getElementById("staff-presensi-tanggal"))==null||w.addEventListener("change",h=>{u=h.target.value}),(I=document.getElementById("btn-mark-all-hadir"))==null||I.addEventListener("click",()=>{document.querySelectorAll(".attendance-toggle-group").forEach(h=>{h.querySelectorAll(".attendance-chip").forEach(d=>{d.className="attendance-chip"+(d.dataset.status==="hadir"?" selected-hadir":"")})}),y.info("Semua Hadir","Status seluruh mahasiswa diubah ke Hadir.")}),document.querySelectorAll(".attendance-chip").forEach(h=>{h.addEventListener("click",()=>{const d=h.parentElement,r=h.dataset.status;d.querySelectorAll(".attendance-chip").forEach(b=>{b.className="attendance-chip"+(b.dataset.status===r?` selected-${r}`:"")})})}),(p=document.getElementById("btn-save-presensi"))==null||p.addEventListener("click",()=>{if(!n)return;if(!D("admin","dosen")){y.error("Akses Dibatasi","Hanya Pengajar atau Administrator yang berwenang mencatat presensi.");return}if(D("dosen")&&!D("admin")){const b=i.getAll("dosen").find(x=>x.user_id===a.id),A=i.getById("jadwal",n);if(A&&A.dosen_id&&A.dosen_id!==(b==null?void 0:b.id)){y.error("Akses Dibatasi","Anda hanya memiliki izin mencatat presensi untuk kelas yang Anda ampu.");return}}const h=new Set(["hadir","izin","sakit","alpa"]),d=document.querySelectorAll(".attendance-toggle-group");let r=0;d.forEach(b=>{const A=b.dataset.mhs,x=b.querySelector('.attendance-chip[class*="selected-"]'),v=x?x.dataset.status:"hadir",E=h.has(v)?v:"hadir",B=i.getAll("presensi").find(S=>S.jadwal_id===n&&S.mahasiswa_id===A&&S.pertemuan_ke===s);B?i.update("presensi",B.id,{status:E,tanggal:u,updated_at:new Date().toISOString()}):i.create("presensi",{jadwal_id:n,mahasiswa_id:A,pertemuan_ke:s,tanggal:u,status:E,created_at:new Date().toISOString()}),r++}),y.success("Presensi Disimpan",`Presensi pertemuan ke-${s} berhasil disimpan (${r} mahasiswa).`),f()})}return{html:`
      <div class="page-header">
        <div>
          <h1 class="page-title">Presensi Kelas Perkuliahan</h1>
          <p class="page-subtitle">${e?`Semester: ${e.nama}`:"Manajemen Kehadiran Mahasiswa"}</p>
        </div>
      </div>
      <div id="presensi-content">${o()}</div>
    `,init(){k()}}}async function xe(){function a(){return i.getAll("pengumuman").sort((s,u)=>s.is_pinned!==u.is_pinned?s.is_pinned?-1:1:new Date(u.created_at)-new Date(s.created_at)).map(s=>`
      <div class="announcement-card ${s.is_pinned?"pinned":""}" style="margin-bottom: 16px;">
        <div class="announcement-meta">
          ${s.is_pinned?`<span class="badge badge-primary">${_.pin} Disematkan</span>`:""}
          <span class="badge badge-gray">${g(s.kategori)}</span>
          <span class="text-tertiary" style="font-size:12px;">${ba(s.created_at)}</span>
        </div>
        <div class="announcement-title">${g(s.judul)}</div>
        <div class="announcement-excerpt" style="-webkit-line-clamp:4;">${g(s.konten).replace(/\n/g,"<br>")}</div>
        ${D("admin")?`<div class="mt-3"><button class="btn btn-ghost btn-sm" data-action="del-peng" data-id="${s.id}">${_.trash} Hapus</button></div>`:""}
      </div>
    `).join("")||'<div class="empty-state"><div class="empty-state-title">Belum ada pengumuman</div></div>'}function t(){const n=document.getElementById("peng-content");n&&(n.innerHTML=a(),e())}function e(){document.querySelectorAll('[data-action="del-peng"]').forEach(n=>n.addEventListener("click",()=>{if(!D("admin")){y.error("Akses Ditolak","Hanya administrator yang diizinkan menghapus pengumuman.");return}G({title:"Hapus Pengumuman?",message:"Akan dihapus permanen.",onConfirm:()=>{i.remove("pengumuman",n.dataset.id),y.success("Dihapus"),t()}})}))}function l(){if(!D("admin")){y.error("Akses Ditolak","Hanya administrator yang diizinkan membuat pengumuman.");return}Y({title:"Buat Pengumuman",body:`
      <form id="peng-form">
        <div class="form-group">
          <label class="form-label">Judul <span class="required">*</span></label>
          <input class="form-control" name="judul" required />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Kategori</label>
            <select class="form-control" name="kategori">
              <option value="umum">Umum</option>
              <option value="akademik">Akademik</option>
              <option value="kemahasiswaan">Kemahasiswaan</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Sematkan?</label>
            <select class="form-control" name="is_pinned">
              <option value="false">Tidak</option>
              <option value="true">Ya</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Konten <span class="required">*</span></label>
          <textarea class="form-control" name="konten" rows="6" required></textarea>
        </div>
      </form>
    `,size:"lg",footer:'<button class="btn btn-secondary" id="peng-cancel">Batal</button><button class="btn btn-primary" id="peng-save">Publish</button>'}),document.getElementById("peng-cancel").addEventListener("click",N),document.getElementById("peng-save").addEventListener("click",()=>{if(!D("admin")){y.error("Akses Ditolak","Hanya administrator yang diizinkan mempublikasikan pengumuman.");return}const s=Object.fromEntries(new FormData(document.getElementById("peng-form"))),o=aa({judul:{type:"string",required:!0,maxLength:150,label:"Judul Warta",noInjection:!0},kategori:{type:"enum",allowed:["umum","akademik","kemahasiswaan"],default:"umum",label:"Kategori"},konten:{type:"string",required:!0,maxLength:3e3,label:"Isi Konten"}},s);if(!o.valid){y.error("Validasi Gagal",o.errors[0]);return}const f=o.data;i.create("pengumuman",{judul:f.judul,konten:f.konten,kategori:f.kategori,is_pinned:s.is_pinned==="true",created_by:F().id,created_at:new Date().toISOString()}),N(),y.success("Pengumuman dipublish"),t()})}return{html:`
      <div class="page-header">
        <div>
          <h1 class="page-title">Pengumuman Kampus</h1>
          <p class="page-subtitle">Pusat informasi & berita akademik resmi</p>
        </div>
        ${D("admin")?`<button class="btn btn-primary" id="peng-add">${_.plus} Buat Pengumuman</button>`:""}
      </div>
      <div id="peng-content">${a()}</div>
    `,init(){var n;e(),(n=document.getElementById("peng-add"))==null||n.addEventListener("click",l)}}}async function Be(){const a=F(),t=a.role;let e="";const l=U(a.full_name),n=W(a.full_name);if(t==="mahasiswa"){const s=i.getAll("mahasiswa").find(m=>m.user_id===a.id),u=i.toMap("prodi"),o=s?u[s.prodi_id]:null,f=i.toMap("fakultas"),k=o?f[o.fakultas_id]:null;e=`
      <div class="profil-details">
        <div class="profil-detail-group">
          <h3 class="profil-detail-title">Data Akademik Mahasiswa</h3>
          <div class="profil-field"><span class="profil-field-label">NIM</span><span class="profil-field-value">${(s==null?void 0:s.nim)||"-"}</span></div>
          <div class="profil-field"><span class="profil-field-label">Program Studi</span><span class="profil-field-value">${(o==null?void 0:o.nama)||"-"}</span></div>
          <div class="profil-field"><span class="profil-field-label">Fakultas</span><span class="profil-field-value">${(k==null?void 0:k.nama)||"-"}</span></div>
          <div class="profil-field"><span class="profil-field-label">Angkatan</span><span class="profil-field-value">${(s==null?void 0:s.angkatan)||"-"}</span></div>
          <div class="profil-field"><span class="profil-field-label">Status Akademik</span><span class="profil-field-value" style="text-transform:capitalize;">${(s==null?void 0:s.status)||"-"}</span></div>
        </div>
        <div class="profil-detail-group">
          <h3 class="profil-detail-title">Data Pribadi</h3>
          <div class="profil-field"><span class="profil-field-label">Jenis Kelamin</span><span class="profil-field-value">${(s==null?void 0:s.jenis_kelamin)==="L"?"Laki-laki":"Perempuan"}</span></div>
          <div class="profil-field"><span class="profil-field-label">Tempat, Tgl Lahir</span><span class="profil-field-value">${(s==null?void 0:s.tempat_lahir)||"-"}, ${ba(s==null?void 0:s.tanggal_lahir)}</span></div>
          <div class="profil-field"><span class="profil-field-label">Email Kampus</span><span class="profil-field-value">${a.email}</span></div>
          <div class="profil-field"><span class="profil-field-label">Nomor Telepon</span><span class="profil-field-value">${(s==null?void 0:s.no_hp)||"-"}</span></div>
          <div class="profil-field"><span class="profil-field-label">Alamat Tinggal</span><span class="profil-field-value">${(s==null?void 0:s.alamat)||"-"}</span></div>
        </div>
      </div>
    `}else if(t==="dosen"){const s=i.getAll("dosen").find(f=>f.user_id===a.id),u=i.toMap("prodi"),o=s?u[s.prodi_id]:null;e=`
      <div class="profil-details">
        <div class="profil-detail-group">
          <h3 class="profil-detail-title">Data Kepegawaian Dosen</h3>
          <div class="profil-field"><span class="profil-field-label">NIDN</span><span class="profil-field-value">${(s==null?void 0:s.nidn)||"-"}</span></div>
          <div class="profil-field"><span class="profil-field-label">NIP</span><span class="profil-field-value">${(s==null?void 0:s.nip)||"-"}</span></div>
          <div class="profil-field"><span class="profil-field-label">Program Studi</span><span class="profil-field-value">${(o==null?void 0:o.nama)||"-"}</span></div>
          <div class="profil-field"><span class="profil-field-label">Jabatan Fungsional</span><span class="profil-field-value">${(s==null?void 0:s.jabatan_fungsional)||"-"}</span></div>
          <div class="profil-field"><span class="profil-field-label">Pendidikan Terakhir</span><span class="profil-field-value">${(s==null?void 0:s.pendidikan_terakhir)||"-"}</span></div>
          <div class="profil-field"><span class="profil-field-label">Bidang Keahlian</span><span class="profil-field-value">${(s==null?void 0:s.bidang_keahlian)||"-"}</span></div>
        </div>
        <div class="profil-detail-group">
          <h3 class="profil-detail-title">Kontak Resmi</h3>
          <div class="profil-field"><span class="profil-field-label">Email Kampus</span><span class="profil-field-value">${a.email}</span></div>
          <div class="profil-field"><span class="profil-field-label">Nomor HP / WhatsApp</span><span class="profil-field-value">${(s==null?void 0:s.no_hp)||"-"}</span></div>
        </div>
      </div>
    `}else e=`
      <div class="profil-detail-group" style="max-width:540px;">
        <h3 class="profil-detail-title">Informasi Administrator</h3>
        <div class="profil-field"><span class="profil-field-label">Email Resmi</span><span class="profil-field-value">${a.email}</span></div>
        <div class="profil-field"><span class="profil-field-label">Role Akses</span><span class="profil-field-value">Administrator Sistem</span></div>
        <div class="profil-field"><span class="profil-field-label">Status Akses</span><span class="profil-field-value" style="color:var(--success);">Superuser (Full Control)</span></div>
      </div>
    `;return{html:`
      <div class="profil-header animate-fade-in-up">
        <div class="profil-avatar" style="background: ${n}">${l}</div>
        <div class="profil-info">
          <h2>${g(a.full_name)}</h2>
          <p style="text-transform: capitalize;">${t} · ${a.email}</p>
        </div>
      </div>
      ${e}
    `,init(){}}}ie();const Ke={"/dashboard":"Dashboard","/mahasiswa":"Mahasiswa","/dosen":"Dosen","/matkul":"Mata Kuliah","/jadwal":"Jadwal Kuliah","/krs":"KRS","/nilai":"Nilai","/presensi":"Presensi","/semester":"Semester","/pengumuman":"Pengumuman","/profil":"Profil Saya"};de((a,t)=>{var l,n;if(!a.querySelector(".app-shell"))a.innerHTML=`
      <div class="app-shell">
        ${ue(t)}
        <div class="sidebar-overlay" id="sidebar-overlay"></div>
        <div class="main-content">
          ${he(t)}
          <main class="page-content" id="page-content"></main>
        </div>
      </div>
    `,me(),ve();else{document.querySelectorAll(".sidebar-link").forEach(u=>{var f;(u.dataset.route||((f=u.getAttribute("href"))==null?void 0:f.replace("#","")))===t?u.classList.add("active"):u.classList.remove("active")});const s=document.querySelector(".breadcrumb-item.active");s&&(s.textContent=Ke[t]||"SiKampus"),(l=document.getElementById("sidebar"))==null||l.classList.remove("open"),(n=document.getElementById("sidebar-overlay"))==null||n.classList.remove("open")}});J("/login",fe);J("/dashboard",we,["admin","dosen","mahasiswa"]);J("/mahasiswa",ye,["admin"]);J("/dosen",je,["admin"]);J("/matkul",Se,["admin"]);J("/semester",Ae,["admin"]);J("/jadwal",Me,["admin","dosen","mahasiswa"]);J("/krs",Ee,["admin","dosen","mahasiswa"]);J("/nilai",Le,["admin","dosen","mahasiswa"]);J("/presensi",Ie,["admin","dosen","mahasiswa"]);J("/pengumuman",xe,["admin","dosen","mahasiswa"]);J("/profil",Be,["admin","dosen","mahasiswa"]);oe();

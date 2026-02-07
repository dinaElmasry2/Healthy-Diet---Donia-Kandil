"use strict";

// Initialize daily meals
var dailyMeals = {
  'فطار': [],
  'غدا': [],
  'عشا': [],
  'سناك': []
}; // Function to calculate nutrients for a given food and grams

function calculateNutrients(food, grams) {
  var factor = grams / 100;
  return {
    water: Number(food.water) * factor || 0,
    ca: Number(food.ca) * factor || 0,
    ph: Number(food.ph) * factor || 0,
    na: Number(food.na) * factor || 0,
    k: Number(food.k) * factor || 0,
    kcal: Number(food.kcal) * factor || 0,
    fat: Number(food.fat) * factor || 0,
    cho: Number(food.cho) * factor || 0,
    pro: Number(food.pro) * factor || 0
  };
}

var foods = [{
  "name": "بياض بيض دجاج",
  "water": "88",
  "ca": "10",
  "ph": "22",
  "na": "172",
  "k": "133",
  "kcal": "46",
  "fat": "0.1",
  "cho": "0.2",
  "pro": "11"
}, {
  "name": "بيض دجاج",
  "water": "75.2",
  "ca": "62",
  "ph": "218",
  "na": "155",
  "k": "130",
  "kcal": "149",
  "fat": "10.8",
  "cho": "0.3",
  "pro": "12.6"
}, {
  "name": "جبنة قريش منخفضة الدسم",
  "water": "67",
  "ca": "388",
  "ph": "174",
  "na": "145",
  "k": "115",
  "kcal": "91",
  "fat": "0.51",
  "cho": "2.71",
  "pro": "19"
}, {
  "name": "جبنة قريش",
  "water": "77.5",
  "ca": "300",
  "ph": "161",
  "na": "130",
  "k": "95",
  "kcal": "100",
  "fat": "3.5",
  "cho": "4.1",
  "pro": "13"
}, {
  "name": "جبنة بيضاء نصف دسم",
  "water": "65",
  "ca": "357",
  "ph": "175",
  "na": "805",
  "k": "146",
  "kcal": "151",
  "fat": "8.9",
  "cho": "4.6",
  "pro": "13"
}, {
  "name": "جبنة بيضاء",
  "water": "75",
  "ca": "456",
  "ph": "273",
  "na": "2769",
  "k": "115",
  "kcal": "256",
  "fat": "19.8",
  "cho": "3.2",
  "pro": "16.31"
}, {
  "name": "جبنة مثلثات",
  "water": "72",
  "ca": "710",
  "ph": "542",
  "na": "1160",
  "k": "93",
  "kcal": "334",
  "fat": "25",
  "cho": "5.69",
  "pro": "19"
}, {
  "name": "لحم صدور",
  "water": "75.6",
  "ca": "11",
  "ph": "214",
  "na": "58",
  "k": "330",
  "kcal": "109",
  "fat": "3",
  "cho": "0",
  "pro": "20.51"
}, {
  "name": "لحم أوراك",
  "water": "75.11",
  "ca": "12",
  "ph": "186",
  "na": "67",
  "k": "250",
  "kcal": "121",
  "fat": "5",
  "cho": "0",
  "pro": "19"
}, {
  "name": "لحم بتلو",
  "water": "75.11",
  "ca": "10",
  "ph": "253",
  "na": "103",
  "k": "372",
  "kcal": "123",
  "fat": "5.4",
  "cho": "0",
  "pro": "18.71"
}, {
  "name": "لحم أرانب",
  "water": "72.4",
  "ca": "15",
  "ph": "234",
  "na": "72",
  "k": "345",
  "kcal": "133",
  "fat": "5.6",
  "cho": "0",
  "pro": "20.71"
}, {
  "name": "لحم رومي",
  "water": "70.4",
  "ca": "15",
  "ph": "220",
  "na": "70",
  "k": "321",
  "kcal": "151",
  "fat": "7.4",
  "cho": "0",
  "pro": "21"
}, {
  "name": "لحم بقري",
  "water": "67.4",
  "ca": "15",
  "ph": "171",
  "na": "72",
  "k": "375",
  "kcal": "186",
  "fat": "11.91",
  "cho": "0",
  "pro": "19.6"
}, {
  "name": "لحم جاموسي",
  "water": "65.4",
  "ca": "25",
  "ph": "180",
  "na": "63",
  "k": "370",
  "kcal": "210",
  "fat": "15",
  "cho": "0",
  "pro": "18.8"
}, {
  "name": "لحم دجاج  بالجلد",
  "water": "65.6",
  "ca": "11",
  "ph": "194",
  "na": "77",
  "k": "340",
  "kcal": "214",
  "fat": "16",
  "cho": "0",
  "pro": "17.4"
}, {
  "name": "جمبري",
  "water": "77.8",
  "ca": "57",
  "ph": "152",
  "na": "125",
  "k": "205",
  "kcal": "88",
  "fat": "0.91",
  "cho": "0.51",
  "pro": "19.51"
}, {
  "name": "مرجان",
  "water": "79.4",
  "ca": "128",
  "ph": "186",
  "na": "64",
  "k": "215",
  "kcal": "79",
  "fat": "1",
  "cho": "0",
  "pro": "17.6"
}, {
  "name": "سمك مكرونة",
  "water": "76.8",
  "ca": "181",
  "ph": "227",
  "na": "66",
  "k": "243",
  "kcal": "95",
  "fat": "1.51",
  "cho": "0.91",
  "pro": "19.4"
}, {
  "name": "سمك بلطي",
  "water": "77.8",
  "ca": "92",
  "ph": "197",
  "na": "85",
  "k": "280",
  "kcal": "94",
  "fat": "2",
  "cho": "0",
  "pro": "19"
}, {
  "name": "سمك دنيس",
  "water": "76.51",
  "ca": "127",
  "ph": "101",
  "na": "55",
  "k": "180",
  "kcal": "100",
  "fat": "2.4",
  "cho": "3",
  "pro": "19.4"
}, {
  "name": "سمك بوري",
  "water": "73.4",
  "ca": "21",
  "ph": "208",
  "na": "88",
  "k": "280",
  "kcal": "133",
  "fat": "6.31",
  "cho": "0",
  "pro": "19"
}, {
  "name": "سمك تونة معبأ",
  "water": "54.2",
  "ca": "10",
  "ph": "189",
  "na": "450",
  "k": "285",
  "kcal": "267",
  "fat": "18.51",
  "cho": "0.4",
  "pro": "24.6"
}, {
  "name": "جيلاتين",
  "water": "12.4",
  "ca": "0",
  "ph": "0",
  "na": "0",
  "k": "0",
  "kcal": "345",
  "fat": "0.1",
  "cho": "0",
  "pro": "86"
}, {
  "name": "فول جاف",
  "water": "10.3",
  "ca": "85",
  "ph": "386",
  "na": "35",
  "k": "724",
  "kcal": "326",
  "fat": "1.5",
  "cho": "54",
  "pro": "24.1"
}, {
  "name": "فول جاف مدشوش",
  "water": "10.4",
  "ca": "92",
  "ph": "359",
  "na": "39",
  "k": "640",
  "kcal": "346",
  "fat": "2",
  "cho": "56.2",
  "pro": "25.9"
}, {
  "name": "فاصوليا حمراء جافة",
  "water": "11.6",
  "ca": "120",
  "ph": "374",
  "na": "20",
  "k": "1309",
  "kcal": "323",
  "fat": "1.3",
  "cho": "54.8",
  "pro": "23.1"
}, {
  "name": "فاصوليا بيضاء جافة",
  "water": "10.8",
  "ca": "148",
  "ph": "415",
  "na": "36",
  "k": "1270",
  "kcal": "333",
  "fat": "1.4",
  "cho": "58",
  "pro": "22.1"
}, {
  "name": "حمص الشام جاف",
  "water": "8.6",
  "ca": "127",
  "ph": "352",
  "na": "50",
  "k": "962",
  "kcal": "352",
  "fat": "4.2",
  "cho": "58.3",
  "pro": "20.3"
}, {
  "name": "حمص أصفر جاف",
  "water": "10.5",
  "ca": "155",
  "ph": "430",
  "na": "34",
  "k": "855",
  "kcal": "354",
  "fat": "4.4",
  "cho": "59",
  "pro": "19.6"
}, {
  "name": "لوبيا جافة",
  "water": "11.3",
  "ca": "104",
  "ph": "347",
  "na": "30",
  "k": "1217",
  "kcal": "330",
  "fat": "1.2",
  "cho": "56.7",
  "pro": "23"
}, {
  "name": "عدس بجبة جاف",
  "water": "10",
  "ca": "48",
  "ph": "327",
  "na": "30",
  "k": "725",
  "kcal": "340",
  "fat": "1.1",
  "cho": "60",
  "pro": "22.4"
}, {
  "name": "عدس أصفر جاف",
  "water": "11.5",
  "ca": "50",
  "ph": "330",
  "na": "41",
  "k": "765",
  "kcal": "340",
  "fat": "0.7",
  "cho": "60.5",
  "pro": "22.9"
}, {
  "name": "بسلة جافة",
  "water": "10",
  "ca": "82",
  "ph": "352",
  "na": "32",
  "k": "928",
  "kcal": "345",
  "fat": "2.1",
  "cho": "59.4",
  "pro": "22.1"
}, {
  "name": "ترمس جاف",
  "water": "8",
  "ca": "279",
  "ph": "490",
  "na": "94",
  "k": "605",
  "kcal": "355",
  "fat": "9",
  "cho": "30.5",
  "pro": "38"
}, {
  "name": "دقيق فول الصويا",
  "water": "7.5",
  "ca": "268",
  "ph": "424",
  "na": "28",
  "k": "1870",
  "kcal": "362",
  "fat": "3.9",
  "cho": "37.1",
  "pro": "44.5"
}, {
  "name": "فول صويا",
  "water": "9.3",
  "ca": "305",
  "ph": "563",
  "na": "21",
  "k": "1618",
  "kcal": "426",
  "fat": "19.9",
  "cho": "30.1",
  "pro": "31.7"
}, {
  "name": "طعمية",
  "water": "32.7",
  "ca": "24",
  "ph": "118",
  "na": "524",
  "k": "258",
  "kcal": "355",
  "fat": "20.1",
  "cho": "32.6",
  "pro": "10.9"
}, {
  "name": "بسلة خضراء",
  "water": "75.3",
  "ca": "20",
  "ph": "122",
  "na": "3",
  "k": "286",
  "kcal": "89",
  "fat": "0.4",
  "cho": "15.1",
  "pro": "6.2"
}, {
  "name": "فول حيراتي",
  "water": "77.28",
  "ca": "31",
  "ph": "110",
  "na": "6",
  "k": "250",
  "kcal": "79",
  "fat": "0.4",
  "cho": "13.2",
  "pro": "5.7"
}, {
  "name": "لبن جاموسي",
  "water": "55",
  "ca": "180",
  "ph": "86",
  "na": "52",
  "k": "142",
  "kcal": "102",
  "fat": "7.1",
  "cho": "5.4",
  "pro": "4.2"
}, {
  "name": "لبن بقري",
  "water": "79",
  "ca": "123",
  "ph": "87",
  "na": "54",
  "k": "149",
  "kcal": "64",
  "fat": "3.7",
  "cho": "4.42",
  "pro": "3.29"
}, {
  "name": "لبن كامل الدسم",
  "water": "69",
  "ca": "120",
  "ph": "92",
  "na": "48",
  "k": "142",
  "kcal": "64",
  "fat": "3.5",
  "cho": "4.71",
  "pro": "3.29"
}, {
  "name": "لبن نصف دسم",
  "water": "63",
  "ca": "128",
  "ph": "88",
  "na": "52",
  "k": "153",
  "kcal": "48",
  "fat": "1.5",
  "cho": "5.08",
  "pro": "3.42"
}, {
  "name": "لبن خالي الدسم",
  "water": "89.6",
  "ca": "126",
  "ph": "95",
  "na": "50",
  "k": "143",
  "kcal": "41",
  "fat": "0.6",
  "cho": "5.29",
  "pro": "3.5"
}, {
  "name": "لبن جاف خالي الدسم",
  "water": "5",
  "ca": "1045",
  "ph": "803",
  "na": "462",
  "k": "1201",
  "kcal": "362",
  "fat": "1.5",
  "cho": "50",
  "pro": "37"
}, {
  "name": "لبن جاف كامل الدسم",
  "water": "2.7",
  "ca": "930",
  "ph": "850",
  "na": "350",
  "k": "1450",
  "kcal": "479",
  "fat": "26.2",
  "cho": "38.7",
  "pro": "26.7"
}, {
  "name": "زبادي",
  "water": "87",
  "ca": "168",
  "ph": "101",
  "na": "62",
  "k": "180",
  "kcal": "64",
  "fat": "3.2",
  "cho": "5.5",
  "pro": "3.4"
}, {
  "name": "زبادي منخفض الدسم",
  "water": "87.5",
  "ca": "170",
  "ph": "105",
  "na": "60",
  "k": "185",
  "kcal": "50",
  "fat": "0.9",
  "cho": "6.4",
  "pro": "4"
}, {
  "name": "ذرة بيضاء",
  "water": "10.7",
  "ca": "27",
  "ph": "254",
  "na": "8",
  "k": "125",
  "kcal": "364",
  "fat": "4",
  "cho": "72",
  "pro": "10.2"
}, {
  "name": "ذرة صفراء",
  "water": "10.1",
  "ca": "26",
  "ph": "239",
  "na": "10",
  "k": "161",
  "kcal": "368",
  "fat": "5.5",
  "cho": "67",
  "pro": "12.7"
}, {
  "name": "كورن فليكس",
  "water": "5",
  "ca": "15",
  "ph": "44",
  "na": "464",
  "k": "139",
  "kcal": "373",
  "fat": "2.1",
  "cho": "82.5",
  "pro": "6.2"
}, {
  "name": "دقيق ذرة",
  "water": "11.1",
  "ca": "22",
  "ph": "183",
  "na": "6",
  "k": "95",
  "kcal": "359",
  "fat": "2.5",
  "cho": "75",
  "pro": "8.9"
}, {
  "name": "مكرونة - شعرية",
  "water": "9.9",
  "ca": "35",
  "ph": "128",
  "na": "10",
  "k": "176",
  "kcal": "361",
  "fat": "1.1",
  "cho": "76",
  "pro": "12"
}, {
  "name": "حبوب أرز طويلة",
  "water": "11.2",
  "ca": "22",
  "ph": "108",
  "na": "13",
  "k": "108",
  "kcal": "357",
  "fat": "0.8",
  "cho": "79",
  "pro": "8.7"
}, {
  "name": "حبوب أرز قصيرة",
  "water": "12.5",
  "ca": "30",
  "ph": "98",
  "na": "11",
  "k": "93",
  "kcal": "351",
  "fat": "0.7",
  "cho": "79",
  "pro": "7.5"
}, {
  "name": "دقيق أرز",
  "water": "11.6",
  "ca": "18",
  "ph": "106",
  "na": "13",
  "k": "80",
  "kcal": "354",
  "fat": "0.5",
  "cho": "80",
  "pro": "7.5"
}, {
  "name": "سميد",
  "water": "11",
  "ca": "26",
  "ph": "114",
  "na": "5",
  "k": "208",
  "kcal": "360",
  "fat": "1.8",
  "cho": "74",
  "pro": "12"
}, {
  "name": "درة عويجة",
  "water": "8.9",
  "ca": "40",
  "ph": "250",
  "na": "10",
  "k": "131",
  "kcal": "366",
  "fat": "3.6",
  "cho": "72.5",
  "pro": "10.9"
}, {
  "name": "حبوب قمح",
  "water": "12.1",
  "ca": "35",
  "ph": "412",
  "na": "10",
  "k": "315",
  "kcal": "344",
  "fat": "1.6",
  "cho": "70.5",
  "pro": "12"
}, {
  "name": "دقيق أسمر",
  "water": "12.1",
  "ca": "28",
  "ph": "118",
  "na": "8",
  "k": "265",
  "kcal": "350",
  "fat": "1.3",
  "cho": "72.5",
  "pro": "11.8"
}, {
  "name": "دقيق أبيض",
  "water": "11.8",
  "ca": "18",
  "ph": "92",
  "na": "6",
  "k": "120",
  "kcal": "354",
  "fat": "1",
  "cho": "76.5",
  "pro": "10"
}, {
  "name": "برغل",
  "water": "11.8",
  "ca": "43",
  "ph": "405",
  "na": "37",
  "k": "350",
  "kcal": "352",
  "fat": "1.8",
  "cho": "71.5",
  "pro": "12.5"
}, {
  "name": "فريك",
  "water": "10.8",
  "ca": "41",
  "ph": "320",
  "na": "22",
  "k": "300",
  "kcal": "351",
  "fat": "1.7",
  "cho": "72.5",
  "pro": "11.6"
}, {
  "name": "بسكويت سادة",
  "water": "3.5",
  "ca": "109",
  "ph": "173",
  "na": "129",
  "k": "140",
  "kcal": "438",
  "fat": "11.8",
  "cho": "73.5",
  "pro": "9.6"
}, {
  "name": "بقسماط بالسمسم",
  "water": "6.1",
  "ca": "79",
  "ph": "0",
  "na": "410",
  "k": "203",
  "kcal": "379",
  "fat": "2.9",
  "cho": "76.5",
  "pro": "11.7"
}, {
  "name": "فايش",
  "water": "8.1",
  "ca": "85",
  "ph": "0",
  "na": "188",
  "k": "150",
  "kcal": "398",
  "fat": "7.5",
  "cho": "70.5",
  "pro": "12"
}, {
  "name": "فينو",
  "water": "28.8",
  "ca": "14",
  "ph": "94",
  "na": "296",
  "k": "125",
  "kcal": "285",
  "fat": "1",
  "cho": "60.3",
  "pro": "8.7"
}, {
  "name": "خبز لبناني",
  "water": "22",
  "ca": "15",
  "ph": "85",
  "na": "307",
  "k": "104",
  "kcal": "311",
  "fat": "0.7",
  "cho": "66.9",
  "pro": "9.2"
}, {
  "name": "خبز لبناني أسمر",
  "water": "25.8",
  "ca": "27",
  "ph": "0",
  "na": "336",
  "k": "186",
  "kcal": "293",
  "fat": "2.1",
  "cho": "59.1",
  "pro": "9.4"
}, {
  "name": "خبز شامي",
  "water": "27.2",
  "ca": "16",
  "ph": "82",
  "na": "350",
  "k": "120",
  "kcal": "292",
  "fat": "0.9",
  "cho": "62.3",
  "pro": "8.6"
}, {
  "name": "كسكسي",
  "water": "47",
  "ca": "17",
  "ph": "0",
  "na": "4",
  "k": "62",
  "kcal": "213",
  "fat": "0.7",
  "cho": "45.8",
  "pro": "5.8"
}, {
  "name": "خبز بلدي",
  "water": "35.3",
  "ca": "42",
  "ph": "134",
  "na": "338",
  "k": "236",
  "kcal": "254",
  "fat": "1",
  "cho": "52.5",
  "pro": "8.8"
}, {
  "name": "خبز منزلي",
  "water": "35.1",
  "ca": "47",
  "ph": "197",
  "na": "369",
  "k": "208",
  "kcal": "256",
  "fat": "1.3",
  "cho": "52",
  "pro": "9"
}, {
  "name": "كيزر بالسمسم",
  "water": "32.8",
  "ca": "60",
  "ph": "0",
  "na": "330",
  "k": "0",
  "kcal": "273",
  "fat": "3",
  "cho": "49",
  "pro": "12.5"
}, {
  "name": "خبز شمسي",
  "water": "35",
  "ca": "44",
  "ph": "120",
  "na": "375",
  "k": "175",
  "kcal": "259",
  "fat": "1.1",
  "cho": "53.1",
  "pro": "9.2"
}, {
  "name": "توست أسمر",
  "water": "26.8",
  "ca": "58",
  "ph": "100",
  "na": "350",
  "k": "83",
  "kcal": "379",
  "fat": "18.4",
  "cho": "46.3",
  "pro": "7"
}, {
  "name": "توست أبيض",
  "water": "32",
  "ca": "25",
  "ph": "120",
  "na": "159",
  "k": "90",
  "kcal": "290",
  "fat": "4.2",
  "cho": "55.6",
  "pro": "7.5"
}, {
  "name": "كيك",
  "water": "29.33",
  "ca": "120",
  "ph": "266.67",
  "na": "496",
  "k": "268",
  "kcal": "634.67",
  "fat": "45.33",
  "cho": "49.47",
  "pro": "7.33"
}, {
  "name": "كيك إسفنجي",
  "water": "47",
  "ca": "17",
  "ph": "0",
  "na": "4",
  "k": "62",
  "kcal": "213",
  "fat": "0.7",
  "cho": "45.8",
  "pro": "5.8"
}, {
  "name": "كرواسون",
  "water": "26.48",
  "ca": "31.5",
  "ph": "100.5",
  "na": "253.5",
  "k": "177",
  "kcal": "190.5",
  "fat": "0.75",
  "cho": "39.38",
  "pro": "6.6"
}, {
  "name": "كوز درة مشوي",
  "water": "56.9",
  "ca": "7",
  "ph": "0",
  "na": "4",
  "k": "69",
  "kcal": "161",
  "fat": "1",
  "cho": "34.1",
  "pro": "4"
}, {
  "name": "بطاطس",
  "water": "80.5",
  "ca": "7",
  "ph": "46",
  "na": "8",
  "k": "420",
  "kcal": "73",
  "fat": "0.1",
  "cho": "16.4",
  "pro": "1.6"
}, {
  "name": "قلقاس",
  "water": "79.1",
  "ca": "62",
  "ph": "60",
  "na": "14",
  "k": "495",
  "kcal": "77",
  "fat": "0.2",
  "cho": "16.6",
  "pro": "2.1"
}, {
  "name": "بطاطا",
  "water": "70.46",
  "ca": "39.08",
  "ph": "40",
  "na": "12.31",
  "k": "398.46",
  "kcal": "112.31",
  "fat": "0.31",
  "cho": "25.54",
  "pro": "1.85"
}, {
  "name": "بطاطا",
  "water": "70.5",
  "ca": "39",
  "ph": "40",
  "na": "13",
  "k": "398",
  "kcal": "112",
  "fat": "0.3",
  "cho": "25.5",
  "pro": "1.8"
}, {
  "name": "بطيخ",
  "water": "92.8",
  "ca": "6",
  "ph": "11",
  "na": "2",
  "k": "90",
  "kcal": "26",
  "fat": "0.1",
  "cho": "5.9",
  "pro": "0.4"
}, {
  "name": "تفاح",
  "water": "84.5",
  "ca": "5",
  "ph": "12",
  "na": "5",
  "k": "125",
  "kcal": "57",
  "fat": "0.2",
  "cho": "13.5",
  "pro": "0.4"
}, {
  "name": "جريب فروت",
  "water": "88.7",
  "ca": "15",
  "ph": "18",
  "na": "5",
  "k": "140",
  "kcal": "43",
  "fat": "0.1",
  "cho": "9.8",
  "pro": "0.6"
}, {
  "name": "ليمون حلو",
  "water": "90.6",
  "ca": "29",
  "ph": "20",
  "na": "6",
  "k": "140",
  "kcal": "37",
  "fat": "0.5",
  "cho": "7.6",
  "pro": "0.6"
}, {
  "name": "كمثري",
  "water": "83.8",
  "ca": "10",
  "ph": "12",
  "na": "5",
  "k": "144",
  "kcal": "58",
  "fat": "0.2",
  "cho": "13.7",
  "pro": "0.3"
}, {
  "name": "حرنكش",
  "water": "79.9",
  "ca": "27",
  "ph": "42",
  "na": "15",
  "k": "146",
  "kcal": "75",
  "fat": "0.3",
  "cho": "15.3",
  "pro": "2.7"
}, {
  "name": "يوسفي",
  "water": "86.9",
  "ca": "39",
  "ph": "22",
  "na": "7",
  "k": "147",
  "kcal": "48",
  "fat": "0.2",
  "cho": "10.8",
  "pro": "0.7"
}, {
  "name": "تين شوكي",
  "water": "86.5",
  "ca": "50",
  "ph": "35",
  "na": "5",
  "k": "150",
  "kcal": "31",
  "fat": "0.9",
  "cho": "4.8",
  "pro": "1"
}, {
  "name": "توت",
  "water": "83.5",
  "ca": "30",
  "ph": "27",
  "na": "2",
  "k": "155",
  "kcal": "60",
  "fat": "0.5",
  "cho": "12.5",
  "pro": "1.3"
}, {
  "name": "ليمون بلدي",
  "water": "91.1",
  "ca": "27",
  "ph": "22",
  "na": "5",
  "k": "160",
  "kcal": "33",
  "fat": "0.3",
  "cho": "6.9",
  "pro": "0.6"
}, {
  "name": "ليمون",
  "water": "91.3",
  "ca": "32",
  "ph": "14",
  "na": "4",
  "k": "165",
  "kcal": "32",
  "fat": "0.2",
  "cho": "6.7",
  "pro": "0.8"
}, {
  "name": "كاكا",
  "water": "77",
  "ca": "12",
  "ph": "22",
  "na": "4",
  "k": "179",
  "kcal": "85",
  "fat": "0.5",
  "cho": "19.3",
  "pro": "0.9"
}, {
  "name": "تين",
  "water": "80.4",
  "ca": "62",
  "ph": "28",
  "na": "4",
  "k": "180",
  "kcal": "72",
  "fat": "0.4",
  "cho": "15.8",
  "pro": "1.3"
}, {
  "name": "برتقال",
  "water": "85.5",
  "ca": "37",
  "ph": "28",
  "na": "3",
  "k": "181",
  "kcal": "56",
  "fat": "0.3",
  "cho": "12.1",
  "pro": "1.1"
}, {
  "name": "جميز",
  "water": "82",
  "ca": "19",
  "ph": "0",
  "na": "9",
  "k": "183",
  "kcal": "66",
  "fat": "0.3",
  "cho": "15",
  "pro": "0.9"
}, {
  "name": "فراولة",
  "water": "90.3",
  "ca": "26",
  "ph": "24",
  "na": "2",
  "k": "185",
  "kcal": "34",
  "fat": "0.4",
  "cho": "6.7",
  "pro": "0.8"
}, {
  "name": "مانجو",
  "water": "81.8",
  "ca": "15",
  "ph": "17",
  "na": "10",
  "k": "200",
  "kcal": "68",
  "fat": "0.3",
  "cho": "15.5",
  "pro": "0.8"
}, {
  "name": "كيوي",
  "water": "85",
  "ca": "30",
  "ph": "0",
  "na": "3",
  "k": "210",
  "kcal": "54",
  "fat": "0.6",
  "cho": "10.2",
  "pro": "1.9"
}, {
  "name": "اناناس",
  "water": "85.7",
  "ca": "15",
  "ph": "12",
  "na": "3",
  "k": "219",
  "kcal": "55",
  "fat": "0.2",
  "cho": "12.7",
  "pro": "0.5"
}, {
  "name": "توت داكن اللون",
  "water": "79.6",
  "ca": "55",
  "ph": "35",
  "na": "25",
  "k": "236",
  "kcal": "76",
  "fat": "0.5",
  "cho": "16.3",
  "pro": "1.6"
}, {
  "name": "باباظ",
  "water": "88",
  "ca": "25",
  "ph": "18",
  "na": "5",
  "k": "237",
  "kcal": "44",
  "fat": "0.2",
  "cho": "10",
  "pro": "0.6"
}, {
  "name": "بشملة",
  "water": "87",
  "ca": "15",
  "ph": "25",
  "na": "12",
  "k": "238",
  "kcal": "51",
  "fat": "0.6",
  "cho": "11",
  "pro": "0.3"
}, {
  "name": "عنب بناتي",
  "water": "80.4",
  "ca": "17",
  "ph": "22",
  "na": "5",
  "k": "242",
  "kcal": "77",
  "fat": "0.6",
  "cho": "17.2",
  "pro": "0.6"
}, {
  "name": "جوافة",
  "water": "81.2",
  "ca": "23",
  "ph": "44",
  "na": "8",
  "k": "255",
  "kcal": "62",
  "fat": "0.5",
  "cho": "13.5",
  "pro": "0.8"
}, {
  "name": "برقوق",
  "water": "86.8",
  "ca": "19",
  "ph": "21",
  "na": "2",
  "k": "260",
  "kcal": "50",
  "fat": "0.2",
  "cho": "11.3",
  "pro": "0.7"
}, {
  "name": "شمام",
  "water": "91.5",
  "ca": "10",
  "ph": "14",
  "na": "8",
  "k": "270",
  "kcal": "30",
  "fat": "0.2",
  "cho": "6.3",
  "pro": "0.8"
}, {
  "name": "كنتالوب",
  "water": "90.8",
  "ca": "15",
  "ph": "18",
  "na": "18",
  "k": "280",
  "kcal": "33",
  "fat": "0.1",
  "cho": "7.3",
  "pro": "0.8"
}, {
  "name": "نبق",
  "water": "76",
  "ca": "34",
  "ph": "27",
  "na": "5",
  "k": "280",
  "kcal": "89",
  "fat": "0.2",
  "cho": "20.3",
  "pro": "1.4"
}, {
  "name": "خوخ",
  "water": "86.2",
  "ca": "15",
  "ph": "22",
  "na": "3",
  "k": "280",
  "kcal": "51",
  "fat": "0.2",
  "cho": "11.7",
  "pro": "0.7"
}, {
  "name": "رمان",
  "water": "80.7",
  "ca": "15",
  "ph": "30",
  "na": "5",
  "k": "280",
  "kcal": "68",
  "fat": "0.4",
  "cho": "15.5",
  "pro": "0.7"
}, {
  "name": "بلح",
  "water": "70",
  "ca": "22",
  "ph": "26",
  "na": "2",
  "k": "300",
  "kcal": "115",
  "fat": "0.2",
  "cho": "27.3",
  "pro": "0.9"
}, {
  "name": "مشمش",
  "water": "84.6",
  "ca": "15",
  "ph": "25",
  "na": "3",
  "k": "304",
  "kcal": "58",
  "fat": "0.4",
  "cho": "12.7",
  "pro": "0.9"
}, {
  "name": "موز",
  "water": "75.2",
  "ca": "10",
  "ph": "25",
  "na": "3",
  "k": "350",
  "kcal": "95",
  "fat": "0.3",
  "cho": "21.7",
  "pro": "1.3"
}, {
  "name": "قشطة",
  "water": "76.5",
  "ca": "20",
  "ph": "38",
  "na": "25",
  "k": "436",
  "kcal": "85",
  "fat": "0.5",
  "cho": "17.3",
  "pro": "2.9"
}, {
  "name": "عجوة",
  "water": "18",
  "ca": "62",
  "ph": "61",
  "na": "3",
  "k": "690",
  "kcal": "315",
  "fat": "0.5",
  "cho": "75.3",
  "pro": "2.3"
}, {
  "name": "زبيب",
  "water": "17",
  "ca": "63",
  "ph": "90",
  "na": "30",
  "k": "740",
  "kcal": "320",
  "fat": "0.3",
  "cho": "76.9",
  "pro": "2.4"
}, {
  "name": "قراصيا",
  "water": "22.5",
  "ca": "41",
  "ph": "61",
  "na": "12",
  "k": "850",
  "kcal": "299",
  "fat": "0.5",
  "cho": "71.2",
  "pro": "2.3"
}, {
  "name": "تين جاف",
  "water": "20.3",
  "ca": "130",
  "ph": "80",
  "na": "13",
  "k": "901",
  "kcal": "293",
  "fat": "1.1",
  "cho": "66.6",
  "pro": "4.1"
}, {
  "name": "مشمش جاف",
  "water": "24",
  "ca": "86",
  "ph": "120",
  "na": "18",
  "k": "1615",
  "kcal": "282",
  "fat": "0.6",
  "cho": "64.6",
  "pro": "4.5"
}, {
  "name": "فلفل ألوان",
  "water": "90",
  "ca": "5",
  "ph": "0",
  "na": "40",
  "k": "62",
  "kcal": "34",
  "fat": "0.3",
  "cho": "6.6",
  "pro": "1.2"
}, {
  "name": "خس بلدي",
  "water": "95",
  "ca": "28",
  "ph": "22",
  "na": "7",
  "k": "125",
  "kcal": "16",
  "fat": "0.3",
  "cho": "2.1",
  "pro": "1.1"
}, {
  "name": "خيار",
  "water": "95",
  "ca": "18",
  "ph": "31",
  "na": "5",
  "k": "130",
  "kcal": "16",
  "fat": "0.1",
  "cho": "3.1",
  "pro": "0.7"
}, {
  "name": "بصل جاف",
  "water": "83.9",
  "ca": "35",
  "ph": "56",
  "na": "13",
  "k": "139",
  "kcal": "60",
  "fat": "0.2",
  "cho": "13.3",
  "pro": "1.2"
}, {
  "name": "فلفل أخضر-رومي",
  "water": "92.2",
  "ca": "15",
  "ph": "25",
  "na": "25",
  "k": "195",
  "kcal": "24",
  "fat": "0.3",
  "cho": "4.1",
  "pro": "1.3"
}, {
  "name": "كوسة",
  "water": "92.8",
  "ca": "25",
  "ph": "31",
  "na": "6",
  "k": "200",
  "kcal": "24",
  "fat": "0.2",
  "cho": "4.2",
  "pro": "1.3"
}, {
  "name": "بامية",
  "water": "86.5",
  "ca": "98",
  "ph": "74",
  "na": "11",
  "k": "210",
  "kcal": "47",
  "fat": "0.2",
  "cho": "9.3",
  "pro": "2"
}, {
  "name": "خس كابوتشي",
  "water": "95.5",
  "ca": "12",
  "ph": "29",
  "na": "9",
  "k": "213",
  "kcal": "15",
  "fat": "0.2",
  "cho": "2.3",
  "pro": "0.9"
}, {
  "name": "بصل أخضر",
  "water": "86.6",
  "ca": "125",
  "ph": "50",
  "na": "10",
  "k": "224",
  "kcal": "49",
  "fat": "0.2",
  "cho": "10.7",
  "pro": "1.1"
}, {
  "name": "فجل أحمر",
  "water": "94",
  "ca": "27",
  "ph": "33",
  "na": "21",
  "k": "246",
  "kcal": "19",
  "fat": "0.1",
  "cho": "3.2",
  "pro": "1.2"
}, {
  "name": "كرنب أبيض",
  "water": "91.6",
  "ca": "40",
  "ph": "32",
  "na": "35",
  "k": "250",
  "kcal": "27",
  "fat": "0.2",
  "cho": "5",
  "pro": "1.3"
}, {
  "name": "جرجير",
  "water": "89.9",
  "ca": "127",
  "ph": "40",
  "na": "33",
  "k": "257",
  "kcal": "32",
  "fat": "0.5",
  "cho": "4.4",
  "pro": "2.5"
}, {
  "name": "حلبة خضراء",
  "water": "86.6",
  "ca": "135",
  "ph": "47",
  "na": "68",
  "k": "260",
  "kcal": "45",
  "fat": "0.5",
  "cho": "6.5",
  "pro": "3.5"
}, {
  "name": "باذنجان رومي",
  "water": "91",
  "ca": "17",
  "ph": "24",
  "na": "8",
  "k": "270",
  "kcal": "27",
  "fat": "0.1",
  "cho": "4.8",
  "pro": "1.8"
}, {
  "name": "كرات",
  "water": "93.9",
  "ca": "87",
  "ph": "35",
  "na": "18",
  "k": "270",
  "kcal": "18",
  "fat": "0.3",
  "cho": "2",
  "pro": "1.8"
}, {
  "name": "باذنجان(ابيض - أسود)",
  "water": "91.3",
  "ca": "15",
  "ph": "25",
  "na": "7",
  "k": "272",
  "kcal": "28",
  "fat": "0.2",
  "cho": "4.9",
  "pro": "1.7"
}, {
  "name": "فاصوليا خضراء",
  "water": "91",
  "ca": "35",
  "ph": "45",
  "na": "8",
  "k": "274",
  "kcal": "30",
  "fat": "0.2",
  "cho": "5.2",
  "pro": "1.8"
}, {
  "name": "لوبيا خضراء",
  "water": "85.4",
  "ca": "52",
  "ph": "86",
  "na": "5",
  "k": "295",
  "kcal": "50",
  "fat": "0.3",
  "cho": "8.4",
  "pro": "3.5"
}, {
  "name": "خبيزة",
  "water": "83.3",
  "ca": "258",
  "ph": "77",
  "na": "48",
  "k": "296",
  "kcal": "55",
  "fat": "0.6",
  "cho": "7.5",
  "pro": "5"
}, {
  "name": "كرنب أحمر",
  "water": "90.2",
  "ca": "55",
  "ph": "0",
  "na": "31",
  "k": "298",
  "kcal": "31",
  "fat": "0.3",
  "cho": "5.4",
  "pro": "1.6"
}, {
  "name": "جزر",
  "water": "89.4",
  "ca": "40",
  "ph": "42",
  "na": "62",
  "k": "300",
  "kcal": "36",
  "fat": "0.2",
  "cho": "7.4",
  "pro": "1.2"
}, {
  "name": "قرنبيط",
  "water": "91.5",
  "ca": "30",
  "ph": "56",
  "na": "15",
  "k": "304",
  "kcal": "28",
  "fat": "0.3",
  "cho": "4.1",
  "pro": "2.3"
}, {
  "name": "شبت",
  "water": "88.9",
  "ca": "150",
  "ph": "41",
  "na": "60",
  "k": "305",
  "kcal": "36",
  "fat": "0.5",
  "cho": "5",
  "pro": "2.9"
}, {
  "name": "قرع عسلي",
  "water": "91.8",
  "ca": "25",
  "ph": "33",
  "na": "2",
  "k": "310",
  "kcal": "26",
  "fat": "0.1",
  "cho": "5.2",
  "pro": "1"
}, {
  "name": "كرفس",
  "water": "85.2",
  "ca": "40",
  "ph": "48",
  "na": "74",
  "k": "315",
  "kcal": "52",
  "fat": "0.2",
  "cho": "11.7",
  "pro": "0.9"
}, {
  "name": "بنجر",
  "water": "86.8",
  "ca": "22",
  "ph": "35",
  "na": "70",
  "k": "320",
  "kcal": "45",
  "fat": "0.1",
  "cho": "9.5",
  "pro": "1.5"
}, {
  "name": "فجل أبيض",
  "water": "91",
  "ca": "213",
  "ph": "0",
  "na": "20",
  "k": "320",
  "kcal": "26",
  "fat": "0.4",
  "cho": "3.7",
  "pro": "2"
}, {
  "name": "طماطم",
  "water": "94.3",
  "ca": "15",
  "ph": "30",
  "na": "10",
  "k": "328",
  "kcal": "20",
  "fat": "0.3",
  "cho": "3.1",
  "pro": "1.1"
}, {
  "name": "مشروم",
  "water": "90.8",
  "ca": "6",
  "ph": "120",
  "na": "10",
  "k": "346",
  "kcal": "31",
  "fat": "0.1",
  "cho": "5.1",
  "pro": "2.5"
}, {
  "name": "خرشوف",
  "water": "85.8",
  "ca": "55",
  "ph": "96",
  "na": "32",
  "k": "350",
  "kcal": "45",
  "fat": "0.2",
  "cho": "7.4",
  "pro": "3.5"
}, {
  "name": "كسبرة",
  "water": "88.5",
  "ca": "182",
  "ph": "64",
  "na": "54",
  "k": "366",
  "kcal": "34",
  "fat": "0.6",
  "cho": "3.5",
  "pro": "3.7"
}, {
  "name": "بروكلي",
  "water": "88.2",
  "ca": "57",
  "ph": "80",
  "na": "35",
  "k": "368",
  "kcal": "38",
  "fat": "0.3",
  "cho": "5.4",
  "pro": "3.5"
}, {
  "name": "ورق عنب",
  "water": "76.4",
  "ca": "394",
  "ph": "45",
  "na": "55",
  "k": "370",
  "kcal": "80",
  "fat": "0.6",
  "cho": "14.7",
  "pro": "4"
}, {
  "name": "خرشوف سلطة",
  "water": "79.7",
  "ca": "35",
  "ph": "90",
  "na": "314",
  "k": "380",
  "kcal": "89",
  "fat": "4.7",
  "cho": "9",
  "pro": "2.7"
}, {
  "name": "ملوخية",
  "water": "83.9",
  "ca": "270",
  "ph": "61",
  "na": "42",
  "k": "380",
  "kcal": "54",
  "fat": "1",
  "cho": "6.3",
  "pro": "5"
}, {
  "name": "سلق",
  "water": "91.2",
  "ca": "85",
  "ph": "32",
  "na": "164",
  "k": "505",
  "kcal": "27",
  "fat": "0.4",
  "cho": "3.5",
  "pro": "2.3"
}, {
  "name": "سبانخ",
  "water": "92.4",
  "ca": "92",
  "ph": "47",
  "na": "58",
  "k": "540",
  "kcal": "22",
  "fat": "0.3",
  "cho": "2.4",
  "pro": "2.5"
}, {
  "name": "رجلة",
  "water": "90.5",
  "ca": "95",
  "ph": "28",
  "na": "30",
  "k": "610",
  "kcal": "31",
  "fat": "0.5",
  "cho": "4.5",
  "pro": "2"
}, {
  "name": "بقدونس",
  "water": "84.6",
  "ca": "210",
  "ph": "54",
  "na": "30",
  "k": "723",
  "kcal": "50",
  "fat": "0.4",
  "cho": "8.2",
  "pro": "3.3"
}, {
  "name": "نشا الذرة",
  "water": "5",
  "ca": "0",
  "ph": "30",
  "na": "5",
  "k": "7",
  "kcal": "380",
  "fat": "0.13",
  "cho": "94.5",
  "pro": "0.19"
}, {
  "name": "سكر أبيض",
  "water": "0.67",
  "ca": "0",
  "ph": "0",
  "na": "0",
  "k": "0",
  "kcal": "400",
  "fat": "0",
  "cho": "100",
  "pro": "0"
}, {
  "name": "عسل أبيض",
  "water": "17.5",
  "ca": "11",
  "ph": "10",
  "na": "6",
  "k": "50",
  "kcal": "329",
  "fat": "0",
  "cho": "82",
  "pro": "0.5"
}, {
  "name": "عسل أسود",
  "water": "26",
  "ca": "29",
  "ph": "0",
  "na": "88",
  "k": "1400",
  "kcal": "280",
  "fat": "0",
  "cho": "70",
  "pro": "0"
}, {
  "name": "مربي",
  "water": "29",
  "ca": "16",
  "ph": "10",
  "na": "14",
  "k": "95",
  "kcal": "283",
  "fat": "0.1",
  "cho": "69.5",
  "pro": "0.5"
}, {
  "name": "زبدة",
  "water": "16.8",
  "ca": "15",
  "ph": "23",
  "na": "10",
  "k": "25",
  "kcal": "742",
  "fat": "82",
  "cho": "0.4",
  "pro": "0.8"
}, {
  "name": "سمن بلدي",
  "water": "0.4",
  "ca": "0",
  "ph": "0",
  "na": "0",
  "k": "0",
  "kcal": "896",
  "fat": "99.6",
  "cho": "0",
  "pro": "0.2"
}, {
  "name": "قشدة",
  "water": "54.2",
  "ca": "65",
  "ph": "0",
  "na": "0",
  "k": "0",
  "kcal": "380",
  "fat": "41.6",
  "cho": "2.1",
  "pro": "1.5"
}, {
  "name": "زيت طعام / زيتون",
  "water": "0.2",
  "ca": "0",
  "ph": "0",
  "na": "0",
  "k": "0",
  "kcal": "899",
  "fat": "100",
  "cho": "0",
  "pro": "0"
}, {
  "name": "زيتون أسود مخلل",
  "water": "69.5",
  "ca": "158",
  "ph": "0",
  "na": "905",
  "k": "137",
  "kcal": "158",
  "fat": "12",
  "cho": "10.9",
  "pro": "1.5"
}, {
  "name": "زيتون أخضر مخلل",
  "water": "82.7",
  "ca": "105",
  "ph": "0",
  "na": "899",
  "k": "150",
  "kcal": "88",
  "fat": "8",
  "cho": "2.9",
  "pro": "1"
}, {
  "name": "أفوكادو",
  "water": "73",
  "ca": "15",
  "ph": "0",
  "na": "3",
  "k": "594",
  "kcal": "165",
  "fat": "14",
  "cho": "7.5",
  "pro": "2.2"
}, {
  "name": "لوز جاف",
  "water": "4.6",
  "ca": "215",
  "ph": "485",
  "na": "7",
  "k": "793",
  "kcal": "640",
  "fat": "55.8",
  "cho": "16.8",
  "pro": "17.6"
}, {
  "name": "بندق جاف",
  "water": "5",
  "ca": "180",
  "ph": "300",
  "na": "5",
  "k": "600",
  "kcal": "633",
  "fat": "55.7",
  "cho": "14.4",
  "pro": "18.6"
}, {
  "name": "فول سوداني",
  "water": "4.6",
  "ca": "55",
  "ph": "380",
  "na": "4",
  "k": "670",
  "kcal": "585",
  "fat": "44.9",
  "cho": "18.8",
  "pro": "26.4"
}, {
  "name": "صنوبر جاف",
  "water": "4.6",
  "ca": "15",
  "ph": "500",
  "na": "53",
  "k": "888",
  "kcal": "614",
  "fat": "50.2",
  "cho": "10.3",
  "pro": "30.2"
}, {
  "name": "فسدق جاف",
  "water": "5.5",
  "ca": "122",
  "ph": "503",
  "na": "15",
  "k": "850",
  "kcal": "631",
  "fat": "54.1",
  "cho": "15.1",
  "pro": "20.9"
}, {
  "name": "حبوب سمسم جاف",
  "water": "4.6",
  "ca": "887",
  "ph": "515",
  "na": "65",
  "k": "506",
  "kcal": "600",
  "fat": "51.8",
  "cho": "14.5",
  "pro": "19"
}, {
  "name": "طحينة سمسم",
  "water": "3",
  "ca": "340",
  "ph": "665",
  "na": "84",
  "k": "209",
  "kcal": "660",
  "fat": "60",
  "cho": "10",
  "pro": "20"
}, {
  "name": "جوز جاف",
  "water": "3.4",
  "ca": "75",
  "ph": "390",
  "na": "5",
  "k": "600",
  "kcal": "695",
  "fat": "64.9",
  "cho": "13",
  "pro": "14.7"
}]; // Populate select dropdown

function populateSelect() {
  var select = document.getElementById('food-select');
  select.innerHTML = '<option value=""></option>'; // Select2 placeholder

  foods.forEach(function (food) {
    var option = document.createElement('option');
    option.value = food.name;
    option.textContent = food.name;
    select.appendChild(option);
  }); // Refresh Select2 to recognize new options

  $('#food-select').select2('destroy').select2({
    theme: 'bootstrap4',
    placeholder: 'اختر الصنف',
    allowClear: true,
    dir: 'rtl',
    language: {
      noResults: function noResults() {
        return 'لا توجد نتائج';
      },
      searching: function searching() {
        return 'جاري البحث...';
      }
    }
  });
} // Add food to meal


function addFood() {
  var gramsInput = document.getElementById('grams');
  var mealType = document.getElementById('meal-type');
  var foodName = $('#food-select').val();
  var grams = Number(gramsInput.value) || 100;
  var meal = mealType.value;

  if (!foodName) {
    alert('يرجى اختيار طعام');
    return;
  }

  var food = foods.find(function (f) {
    return f.name === foodName;
  });

  if (!food) {
    alert('الطعام غير موجود في القائمة');
    return;
  }

  var factor = grams / 100;
  var foodItem = {
    name: food.name,
    grams: grams,
    nutrients: {
      water: Number(food.water) * factor || 0,
      ca: Number(food.ca) * factor || 0,
      ph: Number(food.ph) * factor || 0,
      na: Number(food.na) * factor || 0,
      k: Number(food.k) * factor || 0,
      kcal: Number(food.kcal) * factor || 0,
      fat: Number(food.fat) * factor || 0,
      cho: Number(food.cho) * factor || 0,
      pro: Number(food.pro) * factor || 0
    }
  };
  dailyMeals[meal].push(foodItem);
  updateDisplay(); // Clear inputs

  $('#food-select').val('').trigger('change');
  gramsInput.value = '100';
} // Remove food from meal


function removeFood(meal, index) {
  dailyMeals[meal].splice(index, 1);
  updateDisplay();
} // Edit food in meal


function editFood(meal, index) {
  var item = dailyMeals[meal][index];
  var newGrams = prompt("\u062A\u0639\u062F\u064A\u0644 \u0643\u0645\u064A\u0629 ".concat(item.name, ":"), item.grams);

  if (newGrams !== null && newGrams !== '' && !isNaN(newGrams) && newGrams > 0) {
    var food = foods.find(function (f) {
      return f.name === item.name;
    });

    if (food) {
      item.grams = Number(newGrams);
      item.nutrients = calculateNutrients(food, Number(newGrams));
      updateDisplay();
    }
  }
} // Update display


function updateDisplay() {
  Object.keys(dailyMeals).forEach(function (meal) {
    var mealContainer = document.querySelector("[data-meal=\"".concat(meal, "\"] .meal-items"));
    mealContainer.innerHTML = '';

    if (dailyMeals[meal].length > 0) {
      var table = document.createElement('table');
      table.className = 'meal-table';
      table.innerHTML = "\n                <thead>\n                    <tr>\n                        <th>\u0627\u0644\u0637\u0639\u0627\u0645</th>\n                        <th>\u0627\u0644\u0643\u0645\u064A\u0629 (\u063A\u0631\u0627\u0645)</th>\n                        <th>\u0627\u0644\u0625\u062C\u0631\u0627\u0621\u0627\u062A</th>\n                    </tr>\n                </thead>\n                <tbody>\n                    ".concat(dailyMeals[meal].map(function (item, index) {
        return "\n                        <tr>\n                            <td>".concat(item.name, "</td>\n                            <td>").concat(item.grams, "</td>\n                            <td>\n                                <div class=\"item-buttons\">\n                                    <button class=\"edit-btn\" onclick=\"editFood('").concat(meal, "', ").concat(index, ")\">\u062A\u0639\u062F\u064A\u0644</button>\n                                    <button class=\"remove-btn\" onclick=\"removeFood('").concat(meal, "', ").concat(index, ")\">\u062D\u0630\u0641</button>\n                                </div>\n                            </td>\n                        </tr>\n                    ");
      }).join(''), "\n                </tbody>\n            ");
      mealContainer.appendChild(table);
    }
  }); // Calculate and update totals

  var totals = {
    water: 0,
    ca: 0,
    ph: 0,
    na: 0,
    k: 0,
    kcal: 0,
    fat: 0,
    cho: 0,
    pro: 0
  };
  Object.values(dailyMeals).forEach(function (meal) {
    meal.forEach(function (item) {
      Object.keys(totals).forEach(function (nutrient) {
        totals[nutrient] += item.nutrients[nutrient];
      });
    });
  });
  document.getElementById('total-water').textContent = totals.water.toFixed(1);
  document.getElementById('total-ca').textContent = totals.ca.toFixed(1);
  document.getElementById('total-ph').textContent = totals.ph.toFixed(1);
  document.getElementById('total-na').textContent = totals.na.toFixed(1);
  document.getElementById('total-k').textContent = totals.k.toFixed(1);
  document.getElementById('total-kcal').textContent = totals.kcal.toFixed(1);
  document.getElementById('total-fat').textContent = totals.fat.toFixed(1);
  document.getElementById('total-cho').textContent = totals.cho.toFixed(1);
  document.getElementById('total-pro').textContent = totals.pro.toFixed(1); // Enable/disable new diet button based on whether there are any meals

  var hasMeals = Object.values(dailyMeals).some(function (meal) {
    return meal.length > 0;
  });
  document.getElementById('new-diet').disabled = !hasMeals;
} // Modal functionality


var modal = document.getElementById('patient-modal');
var closeBtn = document.getElementsByClassName('close')[0];
var cancelBtn = document.getElementById('cancel-btn');
document.getElementById('print-prescription').addEventListener('click', function () {
  modal.style.display = 'block';
  clearErrors();
});

closeBtn.onclick = cancelBtn.onclick = function () {
  modal.style.display = 'none';
  clearErrors();
};

window.onclick = function (event) {
  if (event.target == modal || event.target.classList.contains('modal-backdrop')) {
    modal.style.display = 'none';
    clearErrors();
  }
};

function clearErrors() {
  document.getElementById('name-error').textContent = '';
  document.getElementById('age-error').textContent = '';
  document.getElementById('height-error').textContent = '';
} // Validate form


function validateForm() {
  var isValid = true;
  clearErrors();
  var name = document.getElementById('patient-name').value.trim();
  var age = document.getElementById('patient-age').value;
  var height = document.getElementById('patient-height').value;

  if (!name || name.length < 2 || name.length > 50) {
    document.getElementById('name-error').textContent = 'يرجى إدخال اسم صحيح (2-50 حرف)';
    isValid = false;
  }

  if (!age || age < 1 || age > 120) {
    document.getElementById('age-error').textContent = 'يرجى إدخال عمر صحيح (1-120 سنة)';
    isValid = false;
  }

  if (!height || height < 50 || height > 250) {
    document.getElementById('height-error').textContent = 'يرجى إدخال طول صحيح (50-250 سم)';
    isValid = false;
  }

  return isValid;
} // Handle form submission


document.getElementById('patient-form').addEventListener('submit', function (e) {
  e.preventDefault();
  if (!validateForm()) return;
  var patientName = document.getElementById('patient-name').value.trim();
  var patientAge = document.getElementById('patient-age').value;
  var patientHeight = document.getElementById('patient-height').value;
  var now = new Date();
  var date = now.toLocaleDateString('ar-SA');
  var time = now.toLocaleTimeString('ar-SA', {
    hour: '2-digit',
    minute: '2-digit'
  });
  document.getElementById('print-patient-name').textContent = patientName;
  document.getElementById('print-patient-age').textContent = patientAge;
  document.getElementById('print-patient-height').textContent = patientHeight;
  document.getElementById('print-date').textContent = date;
  document.getElementById('print-time').textContent = time;
  modal.style.display = 'none';
  window.print();
  document.getElementById('patient-form').reset();
}); // Real-time validation

document.getElementById('patient-name').addEventListener('input', function () {
  var name = this.value.trim();
  var errorElement = document.getElementById('name-error');
  if (name && (name.length < 2 || name.length > 50)) errorElement.textContent = 'يرجى إدخال اسم صحيح (2-50 حرف)';else errorElement.textContent = '';
});
document.getElementById('patient-age').addEventListener('input', function () {
  var age = this.value;
  var errorElement = document.getElementById('age-error');
  if (age && (age < 1 || age > 120)) errorElement.textContent = 'يرجى إدخال عمر صحيح (1-120 سنة)';else errorElement.textContent = '';
});
document.getElementById('patient-height').addEventListener('input', function () {
  var height = this.value;
  var errorElement = document.getElementById('height-error');
  if (height && (height < 50 || height > 250)) errorElement.textContent = 'يرجى إدخال طول صحيح (50-250 سم)';else errorElement.textContent = '';
}); // New Diet

function newDiet() {
  if (confirm('هل أنت متأكد من إنشاء نظام غذائي جديد؟ سيتم مسح جميع البيانات الحالية.')) {
    dailyMeals = {
      'فطار': [],
      'غدا': [],
      'عشا': [],
      'سناك': []
    };
    updateDisplay();
  }
} // Initialize Select2 for food-select


$(document).ready(function () {
  $('#food-select').select2({
    theme: 'bootstrap4',
    placeholder: 'اختر الصنف',
    allowClear: true,
    dir: 'rtl',
    language: {
      noResults: function noResults() {
        return 'لا توجد نتائج';
      },
      searching: function searching() {
        return 'جاري البحث...';
      }
    }
  }); // Populate select after Select2 is initialized

  populateSelect(); // Set initial button state

  updateDisplay();
}); // Event listeners

document.getElementById('add-food').addEventListener('click', addFood);
document.getElementById('new-diet').addEventListener('click', newDiet); // Allow Enter key to add food

document.getElementById('grams').addEventListener('keypress', function (e) {
  if (e.key === 'Enter') addFood();
});
//# sourceMappingURL=app.dev.js.map

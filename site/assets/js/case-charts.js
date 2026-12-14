// Case-study charts for datafromzero, keeploop and Mini Wrangling. Same pattern as joinbench-charts.js:
// lazy Plotly, theme-aware, a phone layout below 640px of chart width (no drag or zoom, so a swipe
// scrolls the page), and a "Reset view" button (site.js chartReset) once a desktop chart is zoomed.
// The numbers are copied from each repo, read 2026-12-10:
//   datafromzero: lessons per stage, counted from datafromzero.github.io/start/ on 2026-11-25 (docs/BRIEF.md §2)
//   keeploop: docs/proof/sweep.tsv (25 seeds, naive vs keeploop)
//   Mini Wrangling: Result.city_view() from school_decision/pipeline.py on the repo's datasets, and the
//   situational-analysis numbers from school_decision/profile.py (computed 2026-12-14). The What-if panel
//   (Exhibit 10) reruns pipeline.run()'s rules in the browser on DATA.whatif and DATA.areas.
(() => {
  const els = [...document.querySelectorAll("[data-cc-chart]")];
  if (!els.length) return;

  const PLOTLY_SRC = "/assets/vendor/plotly-basic-2.35.2.min.js";
  const PHONE = 640; // keep in step with the .cc-chart reserves in site.css

  const THEMES = {
    dark: { surface: "#121215", text: "#f4f4f5", muted: "#a8a8b1", faint: "#8a8a93", grid: "rgba(255,255,255,0.08)", dot: "rgba(168,168,177,0.6)", accent: "#34d399", zone: "rgba(52,211,153,0.08)", crema: "#e9a35b", bar: "rgba(168,168,177,0.42)" },
    light: { surface: "#ffffff", text: "#111113", muted: "#4f4f57", faint: "#66666e", grid: "rgba(0,0,0,0.08)", dot: "rgba(79,79,87,0.45)", accent: "#047857", zone: "rgba(4,120,87,0.07)", crema: "#a3561a", bar: "rgba(79,79,87,0.3)" },
  };

  const DATA = {
    stages: [
      ["Excel and Sheets", 22, "Foundation"], ["SQL", 39, "Foundation"], ["Python", 28, "Foundation"], ["Advanced core", 44, "Foundation"],
      ["Data Analyst", 18, "Career track"], ["Data Engineer", 31, "Career track"], ["Data Scientist", 16, "Career track"], ["ML / AI Engineer", 10, "Career track"],
    ],
    // seed: [naive kept with no true gain, keeploop kept with no true gain, naive holdout gain, keeploop holdout gain]
    seeds: [
      [2, 0, 0.1352, 0.002], [4, 1, 0.1206, 0.1352], [4, 3, 0.1346, 0.13], [4, 0, 0.127, 0.143], [3, 0, 0.1316, 0.1352],
      [2, 0, 0.1394, 0.048], [1, 0, 0.1292, 0.143], [4, 2, 0.127, 0.143], [1, 0, 0.1312, 0.143], [2, 1, 0.1292, 0.13],
      [4, 0, 0.1206, 0.143], [3, 1, 0.1282, 0.1312], [2, 1, 0.1312, 0.1346], [2, 0, 0.1362, 0.048], [3, 0, 0.1346, 0.1352],
      [3, 0, 0.0846, 0.1352], [1, 0, 0.143, 0.048], [1, 1, 0.1352, 0.1352], [4, 1, 0.1258, 0.0412], [3, 0, 0.13, 0.1452],
      [4, 0, 0.1238, 0], [3, 0, 0.1292, 0.1352], [4, 0, 0.1316, 0.0888], [1, 0, 0.141, 0.0576], [4, 0, 0.1198, 0.143],
    ],
    // city, total crime rate per 100k, startup rank, candidate universities
    cities: [
      ["Phoenix, AZ", 3212.6, 14, 0], ["Los Angeles, CA", 2740.0, 4, 5], ["Riverside, CA", 3167.3, 18, 0], ["Sacramento, CA", 3024.8, 23, 0],
      ["San Diego, CA", 2253.9, 9, 8], ["San Francisco, CA", 4085.4, 6, 0], ["San Jose, CA", 2568.2, 3, 2], ["Washington, DC", 2253.3, 30, 0],
      ["Jacksonville, FL", 3445.2, 27, 0], ["Miami, FL", 3795.9, 2, 0], ["Orlando, FL", 3635.5, 33, 0], ["Tampa, FL", 3011.7, 20, 0],
      ["Atlanta, GA", 3470.8, 13, 0], ["Chicago, IL", 2391.5, 21, 0], ["Indianapolis, IN", 3882.0, 28, 0], ["Baltimore, MD", 3249.7, 17, 0],
      ["Detroit, MI", 2506.5, 36, 0], ["Minneapolis, MN", 2652.7, 37, 0], ["Kansas City, MO", 3481.0, 29, 0], ["St. Louis, MO", 3018.7, 38, 0],
      ["Las Vegas, NV", 3632.8, 11, 0], ["Cincinnati, OH", 3040.4, 32, 0], ["Columbus, OH", 3167.3, 12, 0], ["Philadelphia, PA", 2655.6, 31, 0],
      ["Pittsburgh, PA", 2049.2, 40, 0], ["Providence, RI", 2210.5, 34, 0], ["Nashville, TN", 3192.9, 24, 0], ["Austin, TX", 2960.5, 1, 8],
      ["Dallas, TX", 2891.9, 15, 0], ["San Antonio, TX", 4389.5, 10, 0], ["Virginia Beach, VA", 3036.4, 19, 0], ["Seattle, WA", 4176.3, 16, 0],
      ["Milwaukee, WI", 3439.1, 39, 0],
    ],
    crimeCut: 2979.4, // 50th percentile of all 357 cities' crime rates
    rankCut: 10.75, // top 25% of the 40 ranked metros
    // Mini Wrangling, situational analysis (school_decision/profile.py)
    crimeBins: [[500, 2], [1000, 11], [1500, 42], [2000, 64], [2500, 61], [3000, 78], [3500, 50], [4000, 29], [4500, 10], [5000, 6], [5500, 4]],
    locale: [["City", 3585, 1], ["Suburb", 2298, 1], ["Town", 927, 1], ["Rural", 570, 0], ["No code", 424, 0]],
    csDegrees: [["Awards some", 2954, 1], ["Awards none", 4132, 0], ["Missing", 718, 0]],
    funnel: [["In the dataset", 7804], ["Urban", 6810], ["… with CS / IT degrees", 2666], ["… and a CS / IT bachelor’s", 1682], ["… in a safe city", 252], ["… in a top startup metro", 23]],
    // [metro, rank, total crime rate or null, status: 2 passes, 1 above the median, 0 no usable crime row]
    topMetros: [["Austin, TX", 1, 2960.5, 2], ["Miami, FL", 2, 3795.9, 1], ["San Jose, CA", 3, 2568.2, 2], ["Los Angeles, CA", 4, 2740.0, 2], ["Denver, CO", 5, null, 0],
      ["San Francisco, CA", 6, 4085.4, 1], ["New York, NY", 7, null, 0], ["Houston, TX", 8, null, 0], ["San Diego, CA", 9, 2253.9, 2], ["San Antonio, TX", 10, 4389.5, 1]],
    // [city, 0.4 × safety score, 0.6 × startup score, universities]
    composite: [["San Jose, CA", 0.262, 0.569, 2], ["Austin, TX", 0.201, 0.6, 8], ["Los Angeles, CA", 0.24, 0.554, 5], ["San Diego, CA", 0.305, 0.477, 8]],
    // safety percentile and its crime-rate cutoff; per city, the first percentile it passes at and its universities
    cutoffs: [[20, 2178.7], [25, 2294.5], [30, 2392.3], [35, 2576.7], [40, 2740.1], [45, 2839.9], [50, 2979.4], [55, 3072.1], [60, 3196.0], [65, 3330.9], [70, 3448.1], [75, 3615.5]],
    passFrom: [["San Diego, CA", 25, 8], ["Los Angeles, CA", 40, 5], ["San Jose, CA", 35, 2], ["Austin, TX", 50, 8]],
    // Every one of the 357 cleaned crime areas, safest first: [area, total crime rate per 100k] (profile.crime_areas()).
    // The seven Puerto Rico rows carry the whole area name in State; they are labeled ", PR" here.
    areas: [
      ["San German, PR", 512.1], ["Aguadilla, PR", 818.9], ["Guayama, PR", 1074.8], ["Ponce, PR", 1116.4], ["Gettysburg, PA", 1119.5], ["Arecibo, PR", 1131.2],
      ["The Villages, FL", 1173.0], ["Midland, MI", 1251.9], ["Logan, UT", 1262.8], ["State College, PA", 1280.0], ["Wausau, WI", 1319.4], ["Elizabethtown, KY", 1336.9],
      ["Bloomsburg, PA", 1478.5], ["Elgin, IL", 1531.6], ["Appleton, WI", 1533.7], ["San Juan, PR", 1543.2], ["Mayaguez, PR", 1557.5], ["Montgomery, PA", 1575.4],
      ["Warren, MI", 1591.6], ["Fond du Lac, WI", 1594.5], ["Lancaster, PA", 1602.4], ["Staunton, VA", 1622.7], ["Provo, UT", 1623.2], ["Naples, FL", 1634.4],
      ["Lynchburg, VA", 1635.6], ["Rochester, MN", 1642.0], ["Altoona, PA", 1646.7], ["Green Bay, WI", 1650.5], ["Kingston, NY", 1665.9], ["Bridgeport, CT", 1674.7],
      ["Charlottesville, VA", 1679.1], ["Kenosha, IL", 1686.5], ["Harrisonburg, VA", 1701.5], ["Lebanon, PA", 1734.5], ["Spring, FL", 1747.5], ["Silver Spring, MD", 1763.2],
      ["York, PA", 1768.9], ["Chambersburg, PA", 1779.3], ["Eau Claire, WI", 1798.2], ["St. George, UT", 1809.5], ["Johnstown, PA", 1833.5], ["Wheeling, WV", 1833.6],
      ["Oshkosh, WI", 1861.4], ["Bismarck, ND", 1894.7], ["Lewiston, ME", 1912.1], ["Manhattan, KS", 1917.6], ["Bloomington, IL", 1920.6], ["Monroe, MI", 1928.9],
      ["Morgantown, WV", 1938.1], ["Grand Rapids, MI", 1947.2], ["Boise, ID", 1959.2], ["Greeley, CO", 1966.5], ["Portland, ME", 1968.3], ["Reading, PA", 1990.8],
      ["Williamsport, PA", 1999.9], ["Idaho Falls, ID", 2006.7], ["Ames, IA", 2006.8], ["Gainesville, GA", 2033.9], ["Pittsburgh, PA", 2049.2], ["Bangor, ME", 2051.8],
      ["Parkersburg, WV", 2063.2], ["Burlington, VT", 2083.9], ["Niles, MI", 2105.3], ["Ann Arbor, MI", 2111.4], ["Port St Lucie, FL", 2127.0], ["Carson City, NV", 2144.4],
      ["Watertown, NY", 2150.4], ["Cape Coral, FL", 2157.3], ["Trenton, NJ", 2159.1], ["Madison, WI", 2168.6], ["Jefferson City, MO", 2177.8], ["Elmira, NY", 2178.5],
      ["El Paso, TX", 2179.4], ["Worcester, MA", 2181.0], ["Winchester, VA", 2194.5], ["Manchester, NH", 2205.1], ["Providence, RI", 2210.5], ["San Rafael, CA", 2210.8],
      ["Wenatchee, WA", 2210.9], ["New Bern, NC", 2214.4], ["Utica, NY", 2216.9], ["Napa, CA", 2222.3], ["Iowa City, IA", 2245.0], ["Washington, DC", 2253.3],
      ["San Diego, CA", 2253.9], ["Daphne, AL", 2259.8], ["Racine, WI", 2279.8], ["Oxnard, CA", 2283.8], ["Erie, PA", 2286.4], ["Camden, NJ", 2294.5],
      ["La Crosse, WI", 2296.4], ["Kennewick, WA", 2298.0], ["Lansing, MI", 2298.3], ["California, MD", 2321.2], ["Prescott, AZ", 2330.0], ["Roanoke, VA", 2342.5],
      ["Syracuse, NY", 2343.3], ["Santa Rosa, CA", 2350.2], ["Grand Forks, ND", 2351.8], ["Asheville, NC", 2360.8], ["Norwich, CT", 2363.7], ["Anaheim, CA", 2376.3],
      ["Bay City, MI", 2383.8], ["Hagerstown, MD", 2384.4], ["Rochester, NY", 2388.3], ["Owensboro, KY", 2388.5], ["Chicago, IL", 2391.5], ["Elkhart, IN", 2392.5],
      ["Grand Island, NE", 2401.0], ["Santa Maria, CA", 2427.2], ["Fort Collins, CO", 2428.1], ["Hartford, CT", 2428.2], ["Coeur d'Alene, ID", 2435.7], ["Sherman, TX", 2450.5],
      ["East Stroudsburg, PA", 2455.2], ["Ocala, FL", 2459.7], ["Pittsfield, MA", 2463.3], ["Mankato, MN", 2477.6], ["Dubuque, IA", 2481.2], ["Detroit, MI", 2506.5],
      ["Cedar Rapids, IA", 2539.9], ["Bend, OR", 2540.9], ["San Jose, CA", 2568.2], ["Waterloo, IA", 2572.4], ["Decatur, AL", 2576.3], ["Yuma, AZ", 2577.0],
      ["Saginaw, MI", 2577.9], ["Bowling Green, KY", 2579.0], ["Peoria, IL", 2580.9], ["Janesville, WI", 2586.1], ["Richmond, VA", 2588.2], ["Fort Wayne, IN", 2616.3],
      ["Salinas, CA", 2636.2], ["Minneapolis, MN", 2652.7], ["Fargo, ND", 2652.7], ["Philadelphia, PA", 2655.6], ["Farmington, NM", 2656.3], ["San Sebastian, FL", 2676.6],
      ["Jacksonville, NC", 2713.8], ["Des Moines, IA", 2717.3], ["Bristol, TN", 2718.8], ["Johnson City, TN", 2730.9], ["Los Angeles, CA", 2740.0], ["Jackson, MI", 2740.3],
      ["Fort Walton Beach, FL", 2745.9], ["Florence, AL", 2747.4], ["Casper, WY", 2747.7], ["Sarasota, FL", 2750.8], ["Bluffton, SC", 2753.2], ["Cheyenne, WY", 2759.3],
      ["Corvallis, OR", 2760.8], ["Akron, OH", 2790.8], ["Lafayette, IN", 2801.3], ["Binghamton, NY", 2808.8], ["Lakeland, FL", 2811.8], ["Buffalo, NY", 2815.3],
      ["Clarksville, TN", 2815.4], ["San Luis Obispo, CA", 2816.6], ["St. Cloud, MN", 2828.3], ["Gary, IN", 2829.6], ["Bloomington, IN", 2834.8], ["College Station, TX", 2860.2],
      ["Sioux Falls, SD", 2867.0], ["Burlington, NC", 2871.2], ["Kokomo, IN", 2888.9], ["Canton, OH", 2891.9], ["Dallas, TX", 2891.9], ["Springfield, MA", 2896.3],
      ["Davenport, IA", 2896.4], ["Killeen, TX", 2899.4], ["Dothan, AL", 2903.6], ["Midland, TX", 2913.1], ["Pocatello, ID", 2929.8], ["Morristown, TN", 2933.7],
      ["Madera, CA", 2937.4], ["Visalia, CA", 2953.5], ["Yuba City, CA", 2960.2], ["Austin, TX", 2960.5], ["Kalamazoo, MI", 2979.4], ["Omaha, NE", 2994.1],
      ["Bremerton, WA", 3002.2], ["Sioux City, IA", 3004.9], ["Cumberland, MD", 3007.2], ["Tampa, FL", 3011.7], ["Decatur, IL", 3018.7], ["St. Louis, MO", 3018.7],
      ["Sacramento, CA", 3024.8], ["Dalton, GA", 3033.2], ["Virginia Beach, VA", 3036.4], ["Reno, NV", 3040.0], ["Cincinnati, OH", 3040.4], ["Jackson, MS", 3046.8],
      ["Flint, MI", 3067.1], ["Dover, DE", 3069.5], ["Rapid City, SD", 3069.8], ["Hanford, CA", 3071.5], ["Grants Pass, OR", 3072.3], ["Michigan City, IN", 3073.6],
      ["Lake Havasu City, AZ", 3078.0], ["Columbia, MO", 3114.8], ["Rocky Mount, NC", 3130.6], ["Fort Worth, TX", 3142.1], ["Olympia, WA", 3145.2], ["Flagstaff, AZ", 3154.9],
      ["Bellingham, WA", 3156.2], ["Grand Junction, CO", 3156.4], ["Riverside, CA", 3167.3], ["Columbus, OH", 3167.3], ["Wilmington, DE", 3168.4], ["Spartanburg, SC", 3178.5],
      ["Hattiesburg, MS", 3182.6], ["Melbourne, FL", 3186.7], ["Salem, OR", 3189.9], ["Nashville, TN", 3192.9], ["Mc Allen, TX", 3198.0], ["Evansville, IN", 3209.0],
      ["Colorado Springs, CO", 3209.2], ["Phoenix, AZ", 3212.6], ["Dayton, OH", 3224.5], ["West Atlantic City, NJ", 3231.3], ["Lewiston, ID", 3232.9], ["Tyler, TX", 3241.0],
      ["Baltimore, MD", 3249.7], ["Greenville, NC", 3251.7], ["Charleston, SC", 3259.1], ["Salisbury, MD", 3259.3], ["Victoria, TX", 3276.2], ["Lincoln, NE", 3284.3],
      ["Daytona Beach, FL", 3310.8], ["Knoxville, TN", 3316.6], ["Albany, OR", 3322.7], ["Tuscaloosa, AL", 3324.7], ["Beaumont, TX", 3340.2], ["Las Cruces, NM", 3346.8],
      ["West Palm Beach, FL", 3354.3], ["Honolulu, HI", 3354.6], ["Greensboro, NC", 3366.8], ["Gainesville, FL", 3373.4], ["Cape Girardeau, MO", 3387.0], ["Columbus, IN", 3395.3],
      ["Battle Creek, MI", 3397.9], ["Duluth, MN", 3413.8], ["Waco, TX", 3430.6], ["Athens, GA", 3431.2], ["Fort Lauderdale, FL", 3435.4], ["Milwaukee, WI", 3439.1],
      ["Huntsville, AL", 3439.6], ["Jacksonville, FL", 3445.2], ["Enid, OK", 3447.0], ["Pensacola, FL", 3448.0], ["South Bend, IN", 3448.4], ["Vallejo, CA", 3464.6],
      ["Beckley, WV", 3467.3], ["Rockford, IL", 3469.7], ["Atlanta, GA", 3470.8], ["Kansas City, MO", 3481.0], ["Longview, WA", 3484.0], ["Missoula, MT", 3484.2],
      ["Oklahoma City, OK", 3517.9], ["Ocean, NJ", 3519.1], ["Brownsville, TX", 3529.5], ["Lafayette, LA", 3550.6], ["New Orleans, LA", 3564.6], ["Merced, CA", 3573.0],
      ["Toledo, OH", 3583.2], ["Wichita Falls, TX", 3594.3], ["Rome, GA", 3604.1], ["Eugene, OR", 3615.5], ["Las Vegas, NV", 3632.8], ["Orlando, FL", 3635.5],
      ["Tulsa, OK", 3661.4], ["Walla Walla, WA", 3664.6], ["Laredo, TX", 3673.0], ["Louisville, KY", 3680.9], ["Muskegon, MI", 3682.0], ["Brunswick, GA", 3695.7],
      ["Chico, CA", 3696.0], ["Savannah, GA", 3714.3], ["Wilmington, NC", 3715.6], ["Jonesboro, AR", 3731.3], ["Great Falls, MT", 3737.7], ["Lexington, KY", 3743.7],
      ["Longview, TX", 3755.0], ["Lima, OH", 3758.3], ["Springfield, IL", 3795.7], ["Miami, FL", 3795.9], ["Warner Robins, GA", 3799.3], ["Jackson, TN", 3801.6],
      ["Cleveland, TN", 3807.0], ["Santa Cruz, CA", 3818.4], ["Fort Smith, AR", 3823.0], ["Montgomery, AL", 3827.6], ["Yakima, WA", 3830.8], ["Oakland, CA", 3852.9],
      ["El Centro, CA", 3872.7], ["Indianapolis, IN", 3882.0], ["Houma, LA", 3889.7], ["Springfield, OH", 3894.5], ["Macon, GA", 3897.9], ["Texarkana, TX", 3934.5],
      ["Gulfport, MS", 3940.7], ["Chattanooga, TN", 3948.2], ["Corpus Christi, TX", 3975.9], ["Fresno, CA", 3976.7], ["Baton Rouge, LA", 3978.3], ["Kahului, HI", 3978.7],
      ["Oxford, AL", 3995.1], ["Bakersfield, CA", 3995.6], ["Abilene, TX", 4021.5], ["Redding, CA", 4022.1], ["Topeka, KS", 4023.3], ["Birmingham, AL", 4026.9],
      ["Mount Vernon, WA", 4055.2], ["Billings, MT", 4055.3], ["San Angelo, TX", 4079.5], ["San Francisco, CA", 4085.4], ["Sumter, SC", 4090.7], ["Goldsboro, NC", 4098.6],
      ["Columbia, SC", 4114.6], ["Panama City, FL", 4125.3], ["Charleston, WV", 4127.4], ["Medford, OR", 4166.8], ["Seattle, WA", 4176.3], ["Shreveport, LA", 4176.4],
      ["Myrtle Beach, SC", 4185.0], ["Mobile, AL", 4201.1], ["Joplin, MO", 4206.9], ["Tacoma, WA", 4247.7], ["Stockton, CA", 4263.2], ["Mansfield, OH", 4268.8],
      ["Modesto, CA", 4269.5], ["Amarillo, TX", 4366.1], ["Lawton, OK", 4381.1], ["San Antonio, TX", 4389.5], ["St. Joseph, MO", 4420.1], ["Fairbanks, AK", 4431.1],
      ["Danville, IL", 4445.1], ["Tallahassee, FL", 4523.4], ["Gadsden, AL", 4531.0], ["Pine Bluff, AR", 4531.9], ["Albany, GA", 4562.0], ["Springfield, MO", 4643.8],
      ["Vineland, NJ", 4695.2], ["Columbus, GA", 4809.4], ["Lake Charles, LA", 4846.3], ["Little Rock, AR", 4850.2], ["Memphis, TN", 4997.3], ["Spokane, WA", 5049.9],
      ["Anchorage, AK", 5069.6], ["Tucson, AZ", 5169.9], ["Odessa, TX", 5304.0], ["Lubbock, TX", 5354.8], ["Albuquerque, NM", 5400.4], ["Alexandria, LA", 5502.3],
      ["Hammond, LA", 5540.3], ["Pueblo, CO", 5806.3], ["Monroe, LA", 5861.9],
    ],
    // What-if panel: the 33 cities with both datasets, by startup rank (profile.city_rules_table() and profile.what_if()):
    // [city, total crime rate, startup rank, crime percentile among the 357 areas, eligible universities in the city,
    //  their highest PCIP11, which breaks a tie on the score as score_candidates() does]
    // Percentiles keep full precision: some cities tie exactly, and the order must match pandas' to the last bit.
    whatif: [
      ["Austin, TX", 2960.5, 1, 0.49859943977591037, 8, 0.3929], ["Miami, FL", 3795.9, 2, 0.8011204481792717, 7, 0.3257], ["San Jose, CA", 2568.2, 3, 0.3445378151260504, 2, 0.0146],
      ["Los Angeles, CA", 2740.0, 4, 0.4005602240896359, 5, 0.269], ["San Francisco, CA", 4085.4, 6, 0.8851540616246498, 5, 0.2043], ["San Diego, CA", 2253.9, 9, 0.23809523809523808, 8, 1.0],
      ["San Antonio, TX", 4389.5, 10, 0.9355742296918768, 9, 0.5041], ["Las Vegas, NV", 3632.8, 11, 0.7535014005602241, 3, 0.0237], ["Columbus, OH", 3167.3, 12, 0.5812324929971989, 6, 0.3433],
      ["Atlanta, GA", 3470.8, 13, 0.7142857142857143, 14, 0.4726], ["Phoenix, AZ", 3212.6, 14, 0.6106442577030813, 9, 0.4808], ["Dallas, TX", 2891.9, 15, 0.4677871148459384, 3, 0.0917],
      ["Seattle, WA", 4176.3, 16, 0.9047619047619048, 8, 0.4155], ["Baltimore, MD", 3249.7, 17, 0.6246498599439776, 8, 0.1614], ["Riverside, CA", 3167.3, 18, 0.5812324929971989, 2, 0.0174],
      ["Virginia Beach, VA", 3036.4, 19, 0.5294117647058824, 6, 0.2454], ["Tampa, FL", 3011.7, 20, 0.5154061624649859, 10, 0.3028], ["Chicago, IL", 2391.5, 21, 0.29971988795518206, 19, 0.2654],
      ["Sacramento, CA", 3024.8, 23, 0.5238095238095238, 3, 0.172], ["Nashville, TN", 3192.9, 24, 0.5994397759103641, 10, 0.5], ["Jacksonville, FL", 3445.2, 27, 0.6946778711484594, 6, 0.4774],
      ["Indianapolis, IN", 3882.0, 28, 0.8291316526610645, 8, 1.0], ["Kansas City, MO", 3481.0, 29, 0.7170868347338936, 6, 0.5041], ["Washington, DC", 2253.3, 30, 0.23529411764705882, 12, 0.23],
      ["Philadelphia, PA", 2655.6, 31, 0.38095238095238093, 10, 0.1605], ["Cincinnati, OH", 3040.4, 32, 0.5350140056022409, 5, 0.0782], ["Orlando, FL", 3635.5, 33, 0.7563025210084033, 7, 0.5208],
      ["Providence, RI", 2210.5, 34, 0.21568627450980393, 4, 0.0405], ["Detroit, MI", 2506.5, 36, 0.33613445378151263, 3, 0.0571], ["Minneapolis, MN", 2652.7, 37, 0.3753501400560224, 8, 0.2214],
      ["St. Louis, MO", 3018.7, 38, 0.5196078431372549, 0, 0.0], ["Milwaukee, WI", 3439.1, 39, 0.6890756302521008, 7, 0.2], ["Pittsburgh, PA", 2049.2, 40, 0.16526610644257703, 7, 0.2162],
    ],
  };

  const FONT = "Google Sans, system-ui, sans-serif";
  function base(t, phone, height, zoom) {
    return {
      paper_bgcolor: "rgba(0,0,0,0)", plot_bgcolor: "rgba(0,0,0,0)", height,
      font: { family: FONT, color: t.muted, size: 12 },
      dragmode: zoom && !phone ? "zoom" : false, hovermode: "closest", showlegend: true,
      legend: { orientation: "h", x: 0, xanchor: "left", y: 1, yanchor: "bottom", font: { color: t.muted, size: 12 }, bgcolor: "rgba(0,0,0,0)" },
      hoverlabel: { bgcolor: t.surface, bordercolor: t.grid, font: { family: FONT, color: t.text, size: 12 } },
    };
  }
  const axis = (t, fixed, extra) => ({
    gridcolor: t.grid, zeroline: false, showline: false, fixedrange: fixed,
    tickfont: { color: t.faint, size: 12 }, ...extra,
  });
  const title = (t, text) => ({ text, font: { color: t.muted, size: 12 }, standoff: 8 });

  // datafromzero: lessons per stage, foundations first. Static: a bar chart has nothing to zoom.
  function lessons(t, phone) {
    const rows = DATA.stages;
    const layout = base(t, phone, phone ? 380 : 400, false);
    layout.margin = { l: phone ? 112 : 128, r: 40, t: 36, b: 36 };
    layout.xaxis = axis(t, true, { title: title(t, "lessons") });
    layout.yaxis = axis(t, true, { showgrid: false, automargin: true, categoryorder: "array", categoryarray: rows.map((s) => s[0]).reverse() });
    layout.bargap = 0.35;
    layout.legend = { ...layout.legend, xref: "container", x: 0 };
    return {
      layout,
      traces: ["Foundation", "Career track"].map((group) => {
        const r = rows.filter((s) => s[2] === group);
        return {
          type: "bar", orientation: "h", name: group, y: r.map((s) => s[0]), x: r.map((s) => s[1]),
          text: r.map((s) => s[1]), textposition: "outside", cliponaxis: false, textfont: { color: t.text, size: 12 },
          marker: { color: group === "Foundation" ? t.accent : t.dot },
          hovertemplate: `%{y}: %{x} lessons<extra>${group}</extra>`,
        };
      }),
    };
  }

  // keeploop: changes kept with no true gain, seed by seed.
  function falseKeeps(t, phone) {
    const x = DATA.seeds.map((_, i) => i + 1);
    const layout = base(t, phone, phone ? 340 : 380, true);
    layout.margin = { l: 48, r: 8, t: 36, b: 44 };
    layout.xaxis = axis(t, phone, { title: title(t, "seed"), range: [0.3, 25.7], dtick: phone ? 4 : 2 });
    layout.yaxis = axis(t, phone, { title: title(t, "kept, no true gain"), range: [-0.4, 4.6], dtick: 1 });
    return {
      layout,
      traces: [["Naive loop", 0, -0.14, t.dot], ["keeploop", 1, 0.14, t.accent]].map(([name, k, dx, color]) => ({
        type: "scatter", mode: "markers", name, x: x.map((s) => s + dx), y: DATA.seeds.map((r) => r[k]),
        customdata: x, marker: { color, size: phone ? 8 : 10, line: { color: t.surface, width: 1 } },
        hovertemplate: `${name}<br>seed %{customdata}: %{y} kept with no true gain<extra></extra>`,
      })),
    };
  }

  // keeploop: holdout gain per seed, naive against keeploop. Above the diagonal, keeploop did better.
  function holdout(t, phone) {
    const layout = base(t, phone, phone ? 380 : 440, true);
    layout.margin = { l: 68, r: 8, t: 36, b: 48 };
    layout.xaxis = axis(t, phone, { title: title(t, phone ? "naive gain" : "naive loop · holdout gain"), range: [-0.01, 0.16], tickformat: "+.2f" });
    layout.yaxis = axis(t, phone, { title: title(t, phone ? "keeploop gain" : "keeploop · holdout gain"), range: [-0.01, 0.16], tickformat: "+.2f" });
    return {
      layout,
      traces: [
        { type: "scatter", mode: "lines", name: "Equal gain", x: [-0.01, 0.16], y: [-0.01, 0.16], line: { color: t.faint, width: 1, dash: "dot" }, hoverinfo: "skip" },
        {
          type: "scatter", mode: "markers", name: "One seed", x: DATA.seeds.map((r) => r[2]), y: DATA.seeds.map((r) => r[3]),
          customdata: DATA.seeds.map((_, i) => i + 1), marker: { color: t.accent, size: phone ? 9 : 11, opacity: 0.85, line: { color: t.surface, width: 1 } },
          hovertemplate: "seed %{customdata}<br>naive %{x:+.4f}<br>keeploop %{y:+.4f}<extra></extra>",
        },
      ],
    };
  }

  // Mini Wrangling: every city with both a crime rate and a startup rank; rank 1 at the top.
  function boundary(t, phone) {
    const c = DATA.cities, pass = (r) => r[1] < DATA.crimeCut && r[2] <= DATA.rankCut;
    const unsafeTop = (r) => r[1] >= DATA.crimeCut && r[2] <= DATA.rankCut, other = (r) => !pass(r) && !unsafeTop(r);
    const layout = base(t, phone, phone ? 420 : 480, true);
    layout.margin = { l: 52, r: 8, t: 36, b: 48 };
    layout.xaxis = axis(t, phone, { title: title(t, "total crime rate per 100k residents"), range: [1900, 4550], tickformat: ",d" });
    layout.yaxis = axis(t, phone, { title: title(t, "startup rank (1 = best)"), range: [42, -1], dtick: 10 });
    layout.shapes = [
      { type: "rect", x0: 1900, x1: DATA.crimeCut, y0: -1, y1: DATA.rankCut, fillcolor: t.zone, line: { width: 0 }, layer: "below" },
      { type: "line", x0: DATA.crimeCut, x1: DATA.crimeCut, yref: "paper", y0: 0, y1: 1, line: { color: t.faint, width: 1, dash: "dash" } },
      { type: "line", xref: "paper", x0: 0, x1: 1, y0: DATA.rankCut, y1: DATA.rankCut, line: { color: t.faint, width: 1, dash: "dash" } },
    ];
    layout.annotations = [
      { x: DATA.crimeCut, y: 41, xanchor: "left", xshift: 4, showarrow: false, text: "median crime rate", font: { color: t.faint, size: 11 } },
      { xref: "paper", x: 1, y: DATA.rankCut, xanchor: "right", yanchor: "top", yshift: -2, showarrow: false, text: "top 25% of metros", font: { color: t.faint, size: 11 } },
    ];
    const hover = "<b>%{text}</b><br>%{x:,.0f} crimes per 100k<br>startup rank #%{y}<br>candidate universities: %{customdata}<extra></extra>";
    return {
      layout,
      traces: [
        { type: "scatter", mode: "markers", name: "Fails a rule", x: c.filter(other).map((r) => r[1]), y: c.filter(other).map((r) => r[2]), text: c.filter(other).map((r) => r[0]), customdata: c.filter(other).map((r) => r[3]), marker: { color: t.dot, size: phone ? 7 : 9 }, hovertemplate: hover },
        { type: "scatter", mode: "markers", name: "Top startup metro, above the median", x: c.filter(unsafeTop).map((r) => r[1]), y: c.filter(unsafeTop).map((r) => r[2]), text: c.filter(unsafeTop).map((r) => r[0]), customdata: c.filter(unsafeTop).map((r) => r[3]), marker: { color: t.crema, size: phone ? 9 : 11, line: { color: t.surface, width: 1 } }, hovertemplate: hover },
        { type: "scatter", mode: phone ? "markers" : "markers+text", name: "Safe and top startup metro", x: c.filter(pass).map((r) => r[1]), y: c.filter(pass).map((r) => r[2]), text: c.filter(pass).map((r) => r[0]), customdata: c.filter(pass).map((r) => r[3]), textposition: c.filter(pass).map((r) => (r[0] === "San Jose, CA" ? "middle left" : r[0] === "Los Angeles, CA" ? "bottom right" : "middle right")), textfont: { color: t.text, size: 12 }, marker: { color: t.accent, size: phone ? 11 : 13, line: { color: t.surface, width: 1.5 } }, hovertemplate: hover },
      ],
    };
  }

  // Mini Wrangling: a horizontal bar chart for counts. rows: [label, value, key?]. Static: nothing to zoom.
  function hbars(t, phone, rows, height, unit, left) {
    const layout = base(t, phone, height, false);
    layout.showlegend = false;
    layout.margin = { l: left, r: 56, t: 8, b: 8 };
    layout.xaxis = axis(t, true, { showticklabels: false, showgrid: false, range: [0, Math.max(...rows.map((r) => r[1])) * 1.02] });
    layout.yaxis = axis(t, true, { showgrid: false, categoryorder: "array", categoryarray: rows.map((r) => r[0]).reverse(), tickfont: { color: t.muted, size: 12 } });
    layout.bargap = 0.32;
    return {
      layout,
      traces: [{
        type: "bar", orientation: "h", y: rows.map((r) => r[0]), x: rows.map((r) => r[1]),
        marker: { color: rows.map((r) => (r[2] ? t.accent : t.bar)) },
        text: rows.map((r) => r[1].toLocaleString("en-US")), textposition: "outside", cliponaxis: false,
        textfont: { color: t.text, size: 12 }, hovertemplate: `%{y}: %{x:,} ${unit}<extra></extra>`,
      }],
    };
  }

  // Mini Wrangling, Exhibit 1: areas per 500-wide band of total crime rate, the median band highlighted.
  function crimeHist(t, phone) {
    const b = DATA.crimeBins, inMedian = (r) => r[0] <= DATA.crimeCut && DATA.crimeCut < r[0] + 500;
    const layout = base(t, phone, 320, false);
    layout.showlegend = false;
    layout.margin = { l: 44, r: 8, t: 24, b: 48 };
    layout.bargap = 0.08;
    layout.xaxis = axis(t, true, { title: title(t, "total crime rate per 100k residents"), range: [500, 6000], dtick: phone ? 1500 : 1000, tickformat: ",d", showgrid: false });
    layout.yaxis = axis(t, true, { title: title(t, "areas"), dtick: 20 });
    layout.shapes = [{ type: "line", x0: DATA.crimeCut, x1: DATA.crimeCut, yref: "paper", y0: 0, y1: 1, line: { color: t.text, width: 1, dash: "dash" } }];
    layout.annotations = [{ x: DATA.crimeCut, yref: "paper", y: 1, xanchor: "left", yanchor: "bottom", xshift: 4, showarrow: false, text: "median 2,979", font: { color: t.muted, size: 11 } }];
    return {
      layout,
      traces: [{
        type: "bar", x: b.map((r) => r[0] + 250), y: b.map((r) => r[1]), width: 500,
        customdata: b.map((r) => `${r[0].toLocaleString("en-US")}–${(r[0] + 499).toLocaleString("en-US")}`),
        marker: { color: b.map((r) => (inMedian(r) ? t.accent : t.bar)), line: { color: t.surface, width: 1 } },
        hovertemplate: "%{customdata} per 100k: %{y} areas<extra></extra>",
      }],
    };
  }

  const locale = (t, phone) => hbars(t, phone, DATA.locale, 200, "campuses", 72);
  const csDegrees = (t, phone) => hbars(t, phone, DATA.csDegrees, 136, "campuses", 100);
  function funnel(t, phone) {
    const rows = DATA.funnel.map((r, i) => [r[0], r[1], i === DATA.funnel.length - 1]);
    const chart = hbars(t, phone, rows, 260, "campuses", phone ? 160 : 180);
    chart.traces[0].customdata = DATA.funnel.map((r, i) => (i ? `${((r[1] / DATA.funnel[i - 1][1]) * 100).toFixed(1)}% of the step before` : "the full list"));
    chart.traces[0].hovertemplate = "%{y}: %{x:,} campuses<br>%{customdata}<extra></extra>";
    return chart;
  }

  // Mini Wrangling, Exhibit 4: the 1,682 eligible campuses joined to the crime table on city only, then on city and state.
  function joinKey(t, phone) {
    const y = ["City only", "City and state"];
    const layout = base(t, phone, 200, false);
    layout.legend = { ...layout.legend, xref: "container", x: 0, traceorder: "normal" };
    layout.barmode = "stack";
    layout.bargap = 0.4;
    layout.margin = { l: 104, r: 72, t: phone ? 60 : 36, b: 8 };
    layout.xaxis = axis(t, true, { showticklabels: false, showgrid: false, range: [0, 900] });
    layout.yaxis = axis(t, true, { showgrid: false, categoryorder: "array", categoryarray: [...y].reverse(), tickfont: { color: t.muted, size: 12 } });
    layout.annotations = [["City only", 867], ["City and state", 653]].map(([row, x]) => ({ x, y: row, xanchor: "left", xshift: 6, showarrow: false, text: `${x} rows`, font: { color: t.text, size: 12 } }));
    return {
      layout,
      traces: [
        { type: "bar", orientation: "h", name: "Right state", y, x: [653, 653], marker: { color: t.accent }, hovertemplate: "%{y}: %{x} right matches<extra></extra>" },
        { type: "bar", orientation: "h", name: "Wrong state, same city name", y, x: [214, 0], marker: { color: t.crema }, hovertemplate: "%{y}: %{x} wrong matches<extra></extra>" },
      ],
    };
  }

  // Mini Wrangling, Exhibit 5: the ten top startup metros and why six of them drop out.
  function topMetros(t, phone) {
    const m = DATA.topMetros, label = (r) => `#${r[1]} ${phone ? r[0].replace(/, ..$/, "") : r[0]}`;
    const layout = base(t, phone, 380, false);
    layout.legend = { ...layout.legend, xref: "container", x: 0 };
    layout.margin = { l: phone ? 112 : 136, r: 12, t: phone ? 60 : 36, b: 44 };
    layout.bargap = 0.3;
    layout.xaxis = axis(t, true, { title: title(t, "total crime rate per 100k residents"), range: [0, 4700], dtick: phone ? 2000 : 1000, tickformat: ",d" });
    layout.yaxis = axis(t, true, { showgrid: false, categoryorder: "array", categoryarray: m.map(label).reverse(), tickfont: { color: t.muted, size: 12 } });
    layout.shapes = [{ type: "line", x0: DATA.crimeCut, x1: DATA.crimeCut, yref: "paper", y0: 0, y1: 1, line: { color: t.text, width: 1, dash: "dash" } }];
    layout.annotations = m.filter((r) => r[3] === 0).map((r) => ({ x: 0, y: label(r), xanchor: "left", xshift: 4, showarrow: false, text: "no usable crime row", font: { color: t.faint, size: 11 } }));
    const group = (status, name, color) => {
      const r = m.filter((x) => x[3] === status);
      return { type: "bar", orientation: "h", name, y: r.map(label), x: r.map((x) => x[2]), marker: { color }, hovertemplate: "%{y}: %{x:,.0f} per 100k<extra></extra>" };
    };
    return { layout, traces: [group(2, "Below the median, passes", t.accent), group(1, "Above the median", t.crema)] };
  }

  // Mini Wrangling, Exhibit 6: each candidate city's composite score, split into its weighted parts.
  function composite(t, phone) {
    const c = DATA.composite, y = c.map((r) => r[0]);
    const layout = base(t, phone, 240, false);
    layout.legend = { ...layout.legend, xref: "container", x: 0, traceorder: "normal" };
    layout.barmode = "stack";
    layout.bargap = 0.35;
    layout.margin = { l: 116, r: 48, t: phone ? 60 : 36, b: 32 };
    layout.xaxis = axis(t, true, { range: [0, 0.92], dtick: 0.2, tickformat: ".1f" });
    layout.yaxis = axis(t, true, { showgrid: false, categoryorder: "array", categoryarray: [...y].reverse(), tickfont: { color: t.muted, size: 12 } });
    layout.annotations = c.map((r) => ({ x: r[1] + r[2], y: r[0], xanchor: "left", xshift: 6, showarrow: false, text: (r[1] + r[2]).toFixed(3), font: { color: t.text, size: 12 } }));
    return {
      layout,
      traces: [
        { type: "bar", orientation: "h", name: "Startup, 60% weight", y, x: c.map((r) => r[2]), marker: { color: t.accent }, hovertemplate: "%{y}: startup part %{x:.3f}<extra></extra>" },
        { type: "bar", orientation: "h", name: "Safety, 40% weight", y, x: c.map((r) => r[1]), marker: { color: t.crema }, hovertemplate: "%{y}: safety part %{x:.3f}<extra></extra>" },
      ],
    };
  }

  // Mini Wrangling, Exhibit 7: which candidate cities pass as the safety cutoff moves (startup rule fixed).
  function sensitivity(t, phone) {
    const cut = new Map(DATA.cutoffs), pcts = DATA.cutoffs.map((r) => r[0]);
    const layout = base(t, phone, 260, false);
    layout.legend = { ...layout.legend, xref: "container", x: 0 };
    layout.margin = { l: 116, r: 12, t: phone ? 60 : 36, b: 48 };
    layout.xaxis = axis(t, true, { title: title(t, "safety cutoff, percentile of 357 cities"), range: [17, 78], dtick: phone ? 10 : 5, ticksuffix: "%" });
    layout.yaxis = axis(t, true, { showgrid: false, categoryorder: "array", categoryarray: DATA.passFrom.map((r) => r[0]).reverse(), tickfont: { color: t.muted, size: 12 } });
    layout.shapes = [{ type: "line", x0: 50, x1: 50, yref: "paper", y0: 0, y1: 1, line: { color: t.text, width: 1, dash: "dash" } }];
    const cells = (pass) => DATA.passFrom.flatMap(([city, from, n]) => pcts.filter((p) => (p >= from) === pass).map((p) => [city, p, n]));
    const trace = (pass, name, marker) => {
      const c = cells(pass);
      return {
        type: "scatter", mode: "markers", name, x: c.map((r) => r[1]), y: c.map((r) => r[0]), marker,
        customdata: c.map((r) => [cut.get(r[1]).toLocaleString("en-US"), r[2]]),
        hovertemplate: pass ? "%{y} at p%{x}: on the list, %{customdata[1]} universities<br>cutoff %{customdata[0]} per 100k<extra></extra>" : "%{y} at p%{x}: off the list<br>cutoff %{customdata[0]} per 100k<extra></extra>",
      };
    };
    return {
      layout,
      traces: [
        trace(true, "On the shortlist", { color: t.accent, size: phone ? 10 : 12, line: { color: t.surface, width: 1 } }),
        trace(false, "Off the list", { color: "rgba(0,0,0,0)", size: phone ? 7 : 9, line: { color: t.faint, width: 1.2 } }),
      ],
    };
  }

  // pandas Series.quantile (linear interpolation) on the sorted crime rates, so a cutoff here equals the pipeline's.
  const RATES = DATA.areas.map((a) => a[1]);
  function quantile(p) {
    const pos = (RATES.length - 1) * p, lo = Math.floor(pos), hi = Math.min(lo + 1, RATES.length - 1);
    return RATES[lo] + (RATES[hi] - RATES[lo]) * (pos - lo);
  }
  const fmt = (n) => Math.round(n).toLocaleString("en-US");

  // Mini Wrangling, Exhibit 2: the share of areas at or below each crime rate, with the quartiles marked.
  function crimeEcdf(t, phone) {
    const n = RATES.length, y = RATES.map((_, i) => ((i + 1) / n) * 100);
    const layout = base(t, phone, 340, false);
    layout.showlegend = false;
    layout.margin = { l: 48, r: 12, t: 16, b: 48 };
    layout.xaxis = axis(t, true, { title: title(t, "total crime rate per 100k residents"), range: [400, 6000], dtick: phone ? 1500 : 1000, tickformat: ",d" });
    layout.yaxis = axis(t, true, { title: title(t, "areas at or below"), range: [0, 102], dtick: 25, ticksuffix: "%" });
    const q = [25, 50, 75].map((p) => [p, quantile(p / 100)]);
    layout.shapes = q.flatMap(([p, x]) => [
      { type: "line", x0: 400, x1: x, y0: p, y1: p, line: { color: p === 50 ? t.text : t.faint, width: 1, dash: "dot" } },
      { type: "line", x0: x, x1: x, y0: 0, y1: p, line: { color: p === 50 ? t.text : t.faint, width: 1, dash: "dot" } },
    ]);
    // Labels go above and left of each point: the curve only rises to the right, so that corner is always empty.
    layout.annotations = q.map(([p, x]) => ({ x, y: p, xanchor: "right", yanchor: "bottom", xshift: -6, yshift: 2, showarrow: false, text: `${p === 50 ? "median" : `p${p}`} ${fmt(x)}`, font: { color: p === 50 ? t.text : t.muted, size: 11 } }));
    return {
      layout,
      traces: [
        {
          type: "scatter", mode: "lines", x: RATES, y, line: { color: t.accent, width: 2, shape: "hv" },
          text: DATA.areas.map((a) => a[0]),
          hovertemplate: "<b>%{text}</b><br>%{x:,.1f} per 100k<br>%{y:.0f}% of areas at or below<extra></extra>",
        },
        { type: "scatter", mode: "markers", x: q.map((r) => r[1]), y: q.map((r) => r[0]), marker: { color: t.accent, size: 8, line: { color: t.surface, width: 1.5 } }, hoverinfo: "skip" },
      ],
    };
  }

  // Mini Wrangling, Exhibit 8: all 357 areas on one crime-rate axis, the four candidates and the
  // three unsafe top startup metros highlighted. The vertical spread is a fixed jitter, not a value.
  function crimeStrip(t, phone) {
    const picks = DATA.composite.map((r) => r[0]), unsafe = DATA.topMetros.filter((r) => r[3] === 1).map((r) => r[0]);
    const rate = new Map(DATA.areas), rest = DATA.areas.filter((a) => !picks.includes(a[0]) && !unsafe.includes(a[0]));
    const jitter = (i) => (((i * 0.6180339887) % 1) - 0.5) * 1.1;
    const layout = base(t, phone, 260, false);
    // The base legend (paper x = 0) on purpose: with scatter traces, xref "container" stacks a horizontal legend into a column.
    layout.margin = { l: 12, r: 12, t: phone ? 60 : 36, b: 48 };
    layout.xaxis = axis(t, true, { title: title(t, "total crime rate per 100k residents"), range: [400, 6000], dtick: phone ? 1500 : 1000, tickformat: ",d" });
    layout.yaxis = axis(t, true, { visible: false, range: [-1.7, 1.7] });
    layout.shapes = [{ type: "line", x0: DATA.crimeCut, x1: DATA.crimeCut, yref: "paper", y0: 0, y1: 1, line: { color: t.text, width: 1, dash: "dash" } }];
    // Desktop labels, staggered so neighbors never collide: [name, label offset in px (+ is below), sideways offset]. Austin
    // sits on the median line, so its label is pushed right of it.
    const labels = [["San Diego, CA", -52], ["Los Angeles, CA", -30], ["San Jose, CA", 30], ["Austin, TX", 52, 26], ["Miami, FL", -30], ["San Francisco, CA", 30], ["San Antonio, TX", -52]];
    layout.annotations = [
      { x: DATA.crimeCut, yref: "paper", y: 0, xanchor: "left", yanchor: "bottom", xshift: 4, showarrow: false, text: "median", font: { color: t.muted, size: 11 } },
      ...(phone ? [] : labels.map(([name, ay, ax = 0]) => ({
        x: rate.get(name), y: 0, ax, ay, text: name.replace(/, ..$/, ""), arrowhead: 0, arrowwidth: 1, arrowcolor: t.faint, standoff: 6,
        font: { color: picks.includes(name) ? t.text : t.muted, size: 11 },
      }))),
    ];
    const hover = "<b>%{text}</b><br>%{x:,.1f} per 100k<extra></extra>";
    const named = (names, name, color, size, legendrank) => ({
      type: "scatter", mode: "markers", name, legendrank, x: names.map((c) => rate.get(c)), y: names.map(() => 0), text: names,
      marker: { color, size, line: { color: t.surface, width: 1.5 } }, hovertemplate: hover,
    });
    return {
      layout,
      traces: [
        { type: "scatter", mode: "markers", name: "Other areas", legendrank: 3, x: rest.map((a) => a[1]), y: rest.map((_, i) => jitter(i)), text: rest.map((a) => a[0]), marker: { color: t.dot, size: phone ? 5 : 6 }, hovertemplate: hover },
        named(unsafe, "Top startup metro, above the median", t.crema, phone ? 10 : 12, 2),
        named(picks, "Candidate city", t.accent, phone ? 11 : 13, 1),
      ],
    };
  }

  // Mini Wrangling, Exhibit 10: the What-if panel. The same rules as pipeline.run(), recomputed in the
  // browser from DATA.whatif; checked against the pipeline at all 7,980 slider settings on 2026-12-14.
  const WHATIF = { safety: 50, startup: 25, weight: 40 }; // Robert's rules, percent
  const SLOTS = 10; // the chart always has room for ten bars, so moving a slider never shifts the page
  function shortlist({ safety, startup, weight }) {
    const cut = quantile(safety / 100), rankCut = 1 + 39 * (startup / 100), w = weight / 100;
    const cities = DATA.whatif
      .filter((r) => r[1] < cut && r[2] <= rankCut && r[4] > 0)
      .map(([city, rate, rank, pct, n, pcip]) => ({ city, rate, rank, n, pcip, safe: w * (1 - pct), start: (1 - w) * ((40 - rank) / 39) }))
      .map((c) => ({ ...c, score: c.safe + c.start }))
      .sort((a, b) => b.score - a.score || b.pcip - a.pcip);
    return { cut, rankCut, cities, campuses: cities.reduce((s, c) => s + c.n, 0) };
  }
  function whatif(t, phone) {
    const { cities } = shortlist(WHATIF), top = cities.slice(0, SLOTS);
    const label = (c) => (phone ? c.city.replace(/, ..$/, "") : c.city);
    const layout = base(t, phone, 400, false);
    layout.legend = { ...layout.legend, xref: "container", x: 0, traceorder: "normal" };
    layout.barmode = "stack";
    layout.bargap = 0.35;
    layout.margin = { l: phone ? 96 : 124, r: 12, t: phone ? 60 : 36, b: 32 };
    layout.xaxis = axis(t, true, { range: [0, 1.18], dtick: 0.2, tickformat: ".1f", showgrid: true });
    // Fixed slots: real cities first, then blank categories, so ten rows of space always exist.
    const slots = [...top.map(label), ...Array.from({ length: SLOTS - top.length }, (_, i) => " ".repeat(i + 1))];
    layout.yaxis = axis(t, true, { showgrid: false, categoryorder: "array", categoryarray: [...slots].reverse(), tickfont: { color: t.muted, size: 12 } });
    layout.annotations = top.map((c) => ({ x: c.score, y: label(c), xanchor: "left", xshift: 6, showarrow: false, text: `${c.score.toFixed(3)} · ${c.n}`, font: { color: t.text, size: 12 } }));
    if (!cities.length) layout.annotations.push({ xref: "paper", yref: "paper", x: 0.5, y: 0.5, showarrow: false, text: "No city passes both rules", font: { color: t.muted, size: 14 } });
    const part = (key, name, color) => ({
      type: "bar", orientation: "h", name, y: slots, x: [...top.map((c) => c[key]), ...Array(SLOTS - top.length).fill(0)],
      customdata: top.map((c) => [c.n, fmt(c.rate), c.rank]), marker: { color },
      hovertemplate: `%{y}: ${name.toLowerCase()} %{x:.3f}<br>%{customdata[1]} per 100k · startup rank #%{customdata[2]}<br>%{customdata[0]} universities<extra></extra>`,
    });
    return {
      layout,
      traces: [part("start", `Startup, ${100 - WHATIF.weight}% weight`, t.accent), part("safe", `Safety, ${WHATIF.weight}% weight`, t.crema)],
    };
  }

  const BUILDERS = { lessons, falseKeeps, holdout, boundary, crimeHist, locale, csDegrees, funnel, joinKey, topMetros, composite, sensitivity, crimeEcdf, crimeStrip, whatif };
  const ZOOM = new Set(["falseKeeps", "holdout", "boundary"]);
  const drawn = new Set();
  let plotly = null;

  function render(el, fresh) {
    const t = THEMES[document.documentElement.dataset.theme === "light" ? "light" : "dark"];
    const phone = el.clientWidth < PHONE, kind = el.dataset.ccChart;
    const { traces, layout } = BUILDERS[kind](t, phone);
    window.Plotly[drawn.has(el) && !fresh ? "react" : "newPlot"](el, traces, layout, {
      displayModeBar: false, responsive: true, scrollZoom: false, doubleClick: phone || !ZOOM.has(kind) ? false : "reset",
    }).then(() => { if (ZOOM.has(kind)) window.chartReset?.(el, () => render(el, true)); });
    el.dataset.layout = phone ? "phone" : "desktop";
    drawn.add(el);
  }

  const ready = () => {
    plotly ||= window.Plotly ? Promise.resolve() : new Promise((ok, fail) => {
      const s = document.createElement("script");
      s.src = PLOTLY_SRC; s.onload = ok; s.onerror = fail;
      document.head.appendChild(s);
    });
    return plotly;
  };
  const show = (el) => ready().then(() => render(el));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { io.unobserve(e.target); show(e.target); }
    }), { rootMargin: "400px 0px" });
    els.forEach((el) => io.observe(el));
  } else {
    els.forEach(show);
  }

  // The What-if panel's controls: sliders update WHATIF, then the chart, the four numbers and the table.
  const panel = document.querySelector("[data-whatif]");
  if (panel) {
    const q = (sel) => panel.querySelector(sel), all = (sel) => [...panel.querySelectorAll(sel)];
    const chart = q("[data-cc-chart=whatif]"), live = q("[data-whatif-live]");
    const inputs = all("[data-whatif-input]");
    let speak = 0;
    const update = (quiet) => {
      inputs.forEach((i) => { WHATIF[i.dataset.whatifInput] = Number(i.value); });
      const s = shortlist(WHATIF), rankMax = Math.floor(s.rankCut), first = s.cities[0];
      const out = {
        safety: `${WHATIF.safety}th percentile · under ${fmt(s.cut)} per 100k`,
        startup: `Top ${WHATIF.startup}% · ${rankMax > 1 ? `ranks 1–${rankMax}` : "rank 1 only"}`,
        weight: `${WHATIF.weight}% safety · ${100 - WHATIF.weight}% startups`,
      };
      all("[data-whatif-out]").forEach((o) => { o.textContent = out[o.dataset.whatifOut]; });
      inputs.forEach((i) => i.setAttribute("aria-valuetext", out[i.dataset.whatifInput]));
      const stat = { cities: String(s.cities.length), campuses: String(s.campuses), top: first ? first.city : "None", cut: fmt(s.cut) };
      all("[data-whatif-stat]").forEach((d) => { d.textContent = stat[d.dataset.whatifStat]; });
      const more = s.cities.length - SLOTS;
      q("[data-whatif-more]").textContent = more > 0 ? `Top ${SLOTS} shown; ${more} more in the table.` : "";
      const tbody = q("[data-whatif-rows]");
      tbody.replaceChildren(...s.cities.map((c) => {
        const tr = document.createElement("tr");
        [c.city, fmt(c.rate), `#${c.rank}`, c.score.toFixed(3), String(c.n)].forEach((v, i) => {
          const cell = document.createElement(i ? "td" : "th");
          if (!i) cell.scope = "row";
          cell.textContent = v;
          tr.append(cell);
        });
        return tr;
      }));
      const summary = s.cities.length
        ? `${s.cities.length} ${s.cities.length === 1 ? "city" : "cities"} and ${s.campuses} universities pass. ${first.city} scores highest.`
        : "No city passes both rules.";
      chart.setAttribute("aria-label", `Bar chart of the composite score for each city that passes. ${summary} The numbers are in the table below.`);
      clearTimeout(speak);
      if (quiet !== true) speak = setTimeout(() => { live.textContent = summary; }, 500);
      if (drawn.has(chart)) render(chart);
    };
    inputs.forEach((i) => i.addEventListener("input", update));
    q("[data-whatif-reset]").addEventListener("click", () => {
      inputs.forEach((i) => { i.value = i.defaultValue; });
      update();
    });
    q("[data-whatif-controls]").hidden = false;
    update(true);
  }

  new MutationObserver(() => drawn.forEach((el) => render(el))).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  addEventListener("resize", () => drawn.forEach((el) => {
    if ((el.clientWidth < PHONE ? "phone" : "desktop") !== el.dataset.layout) render(el);
  }));
})();

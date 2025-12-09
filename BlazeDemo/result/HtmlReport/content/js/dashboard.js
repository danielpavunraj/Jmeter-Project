/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
var showControllersOnly = false;
var seriesFilter = "";
var filtersOnlySampleSeries = true;

/*
 * Add header in statistics table to group metrics by category
 * format
 *
 */
function summaryTableHeader(header) {
    var newRow = header.insertRow(-1);
    newRow.className = "tablesorter-no-sort";
    var cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Requests";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 3;
    cell.innerHTML = "Executions";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 7;
    cell.innerHTML = "Response Times (ms)";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Throughput";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 2;
    cell.innerHTML = "Network (KB/sec)";
    newRow.appendChild(cell);
}

/*
 * Populates the table identified by id parameter with the specified data and
 * format
 *
 */
function createTable(table, info, formatter, defaultSorts, seriesIndex, headerCreator) {
    var tableRef = table[0];

    // Create header and populate it with data.titles array
    var header = tableRef.createTHead();

    // Call callback is available
    if(headerCreator) {
        headerCreator(header);
    }

    var newRow = header.insertRow(-1);
    for (var index = 0; index < info.titles.length; index++) {
        var cell = document.createElement('th');
        cell.innerHTML = info.titles[index];
        newRow.appendChild(cell);
    }

    var tBody;

    // Create overall body if defined
    if(info.overall){
        tBody = document.createElement('tbody');
        tBody.className = "tablesorter-no-sort";
        tableRef.appendChild(tBody);
        var newRow = tBody.insertRow(-1);
        var data = info.overall.data;
        for(var index=0;index < data.length; index++){
            var cell = newRow.insertCell(-1);
            cell.innerHTML = formatter ? formatter(index, data[index]): data[index];
        }
    }

    // Create regular body
    tBody = document.createElement('tbody');
    tableRef.appendChild(tBody);

    var regexp;
    if(seriesFilter) {
        regexp = new RegExp(seriesFilter, 'i');
    }
    // Populate body with data.items array
    for(var index=0; index < info.items.length; index++){
        var item = info.items[index];
        if((!regexp || filtersOnlySampleSeries && !info.supportsControllersDiscrimination || regexp.test(item.data[seriesIndex]))
                &&
                (!showControllersOnly || !info.supportsControllersDiscrimination || item.isController)){
            if(item.data.length > 0) {
                var newRow = tBody.insertRow(-1);
                for(var col=0; col < item.data.length; col++){
                    var cell = newRow.insertCell(-1);
                    cell.innerHTML = formatter ? formatter(col, item.data[col]) : item.data[col];
                }
            }
        }
    }

    // Add support of columns sort
    table.tablesorter({sortList : defaultSorts});
}

$(document).ready(function() {

    // Customize table sorter default options
    $.extend( $.tablesorter.defaults, {
        theme: 'blue',
        cssInfoBlock: "tablesorter-no-sort",
        widthFixed: true,
        widgets: ['zebra']
    });

    var data = {"OkPercent": 99.99524058826329, "KoPercent": 0.004759411736709343};
    var dataset = [
        {
            "label" : "FAIL",
            "data" : data.KoPercent,
            "color" : "#FF6347"
        },
        {
            "label" : "PASS",
            "data" : data.OkPercent,
            "color" : "#9ACD32"
        }];
    $.plot($("#flot-requests-summary"), dataset, {
        series : {
            pie : {
                show : true,
                radius : 1,
                label : {
                    show : true,
                    radius : 3 / 4,
                    formatter : function(label, series) {
                        return '<div style="font-size:8pt;text-align:center;padding:2px;color:white;">'
                            + label
                            + '<br/>'
                            + Math.round10(series.percent, -2)
                            + '%</div>';
                    },
                    background : {
                        opacity : 0.5,
                        color : '#000'
                    }
                }
            }
        },
        legend : {
            show : true
        }
    });

    // Creates APDEX table
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.7900784242203174, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.4830097087378641, 500, 1500, "https://blazedemo.com/purchase.php"], "isController": false}, {"data": [0.9272836538461539, 500, 1500, "https://blazedemo.com/reserve.php-0"], "isController": false}, {"data": [0.9933171324422844, 500, 1500, "https://blazedemo.com/purchase.php-5"], "isController": false}, {"data": [0.9866342648845686, 500, 1500, "https://blazedemo.com/purchase.php-4"], "isController": false}, {"data": [0.9411057692307693, 500, 1500, "https://blazedemo.com/reserve.php-3"], "isController": false}, {"data": [0.5096153846153846, 500, 1500, "https://blazedemo.com/reserve.php-4"], "isController": false}, {"data": [0.9585336538461539, 500, 1500, "https://blazedemo.com/reserve.php-1"], "isController": false}, {"data": [0.46776406035665297, 500, 1500, "https://blazedemo.com/confirmation.php"], "isController": false}, {"data": [0.7719665271966527, 500, 1500, "https://blazedemo.com/login-0"], "isController": false}, {"data": [0.9393028846153846, 500, 1500, "https://blazedemo.com/reserve.php-2"], "isController": false}, {"data": [0.7050209205020921, 500, 1500, "https://blazedemo.com/login-1"], "isController": false}, {"data": [0.4902370990237099, 500, 1500, "https://blazedemo.com/login-2"], "isController": false}, {"data": [0.9417067307692307, 500, 1500, "https://blazedemo.com/reserve.php-5"], "isController": false}, {"data": [0.9848116646415553, 500, 1500, "https://blazedemo.com/purchase.php-3"], "isController": false}, {"data": [0.988456865127582, 500, 1500, "https://blazedemo.com/purchase.php-2"], "isController": false}, {"data": [0.996962332928311, 500, 1500, "https://blazedemo.com/purchase.php-1"], "isController": false}, {"data": [0.9617253948967193, 500, 1500, "https://blazedemo.com/purchase.php-0"], "isController": false}, {"data": [0.0, 500, 1500, "Test"], "isController": true}, {"data": [0.4104567307692308, 500, 1500, "https://blazedemo.com/reserve.php"], "isController": false}, {"data": [0.0023148148148148147, 500, 1500, "Transaction Controller"], "isController": true}, {"data": [0.9780521262002744, 500, 1500, "https://blazedemo.com/confirmation.php-5"], "isController": false}, {"data": [0.9807956104252401, 500, 1500, "https://blazedemo.com/confirmation.php-4"], "isController": false}, {"data": [0.9814814814814815, 500, 1500, "https://blazedemo.com/confirmation.php-3"], "isController": false}, {"data": [0.97599451303155, 500, 1500, "https://blazedemo.com/confirmation.php-2"], "isController": false}, {"data": [0.9862825788751715, 500, 1500, "https://blazedemo.com/confirmation.php-1"], "isController": false}, {"data": [0.9540466392318244, 500, 1500, "https://blazedemo.com/confirmation.php-0"], "isController": false}, {"data": [0.4205020920502092, 500, 1500, "https://blazedemo.com/login"], "isController": false}]}, function(index, item){
        switch(index){
            case 0:
                item = item.toFixed(3);
                break;
            case 1:
            case 2:
                item = formatDuration(item);
                break;
        }
        return item;
    }, [[0, 0]], 3);

    // Create statistics table
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 21011, 1, 0.004759411736709343, 517.7281424015943, 3, 75903, 335.0, 983.0, 1231.0, 3531.980000000003, 34.991797886602654, 1962.3167437870031, 54.487342541281194], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["https://blazedemo.com/purchase.php", 824, 1, 0.12135922330097088, 749.4101941747571, 3, 21600, 596.0, 890.0, 1265.75, 3289.25, 1.3925599442976022, 10.435059719316362, 7.36521775226629], "isController": false}, {"data": ["https://blazedemo.com/reserve.php-0", 832, 0, 0.0, 533.4663461538465, 369, 7441, 400.0, 640.5000000000002, 1388.6999999999998, 3421.6899999999996, 1.395305935919904, 10.038253781748661, 1.1707727979280043], "isController": false}, {"data": ["https://blazedemo.com/purchase.php-5", 823, 0, 0.0, 251.74969623329287, 233, 1165, 245.0, 254.60000000000002, 258.0, 553.56, 1.3924042066510565, 0.2381315332392093, 1.2333111478833088], "isController": false}, {"data": ["https://blazedemo.com/purchase.php-4", 823, 0, 0.0, 272.87606318347537, 232, 8363, 245.0, 257.0, 267.0, 1027.5999999999985, 1.3924018508962634, 0.2408572740519232, 1.233309061291905], "isController": false}, {"data": ["https://blazedemo.com/reserve.php-3", 832, 0, 0.0, 474.1875000000001, 275, 7708, 360.0, 441.7000000000005, 937.0499999999997, 3996.6699999999632, 1.3963761353947786, 53.84797106925153, 1.1181918271715998], "isController": false}, {"data": ["https://blazedemo.com/reserve.php-4", 832, 0, 0.0, 732.0012019230754, 447, 15688, 604.5, 740.2000000000003, 1424.7499999999995, 3593.34, 1.395879471176431, 172.80433019386282, 1.116430944231931], "isController": false}, {"data": ["https://blazedemo.com/reserve.php-1", 832, 0, 0.0, 212.95552884615424, 32, 15095, 48.0, 105.10000000000014, 1044.35, 3217.7799999999943, 1.3971429099195467, 114.58396414846491, 1.1420006011744732], "isController": false}, {"data": ["https://blazedemo.com/confirmation.php", 729, 0, 0.0, 894.4170096021938, 572, 41192, 616.0, 1012.0, 1712.5, 4699.800000000061, 1.2871535367589155, 8.478573194608257, 6.967472709233076], "isController": false}, {"data": ["https://blazedemo.com/login-0", 1434, 0, 0.0, 510.380753138076, 323, 13871, 460.0, 598.0, 768.0, 1646.8500000000008, 2.524883483846204, 150.66521942188268, 2.7285106076139147], "isController": false}, {"data": ["https://blazedemo.com/reserve.php-2", 832, 0, 0.0, 458.57692307692315, 258, 15407, 346.0, 499.9000000000003, 793.6999999999998, 3364.35, 1.3963761353947786, 39.52008276717442, 1.115464530032157], "isController": false}, {"data": ["https://blazedemo.com/login-1", 1434, 0, 0.0, 592.7489539748959, 82, 15740, 572.0, 968.0, 1569.25, 6535.850000000151, 2.5259508866369447, 158.397750457102, 3.734864276378484], "isController": false}, {"data": ["https://blazedemo.com/login-2", 717, 0, 0.0, 852.8117154811724, 472, 15600, 816.0, 882.2, 1080.7000000000007, 2875.140000000014, 1.262441741923102, 363.1728809945074, 1.80017210012554], "isController": false}, {"data": ["https://blazedemo.com/reserve.php-5", 832, 0, 0.0, 448.85096153846115, 236, 15347, 307.0, 438.70000000000005, 920.0, 3335.6899999999996, 1.3965237971347764, 5.546787795943032, 1.119673864694972], "isController": false}, {"data": ["https://blazedemo.com/purchase.php-3", 823, 0, 0.0, 292.89671931956264, 232, 19159, 245.0, 256.0, 263.0, 741.8399999999979, 1.3916813641521144, 0.23940660769635305, 1.2326708957870778], "isController": false}, {"data": ["https://blazedemo.com/purchase.php-2", 823, 0, 0.0, 260.992709599028, 233, 2999, 245.0, 257.0, 265.79999999999995, 566.0799999999999, 1.392394783679712, 0.23955577023286662, 1.2305832804981829], "isController": false}, {"data": ["https://blazedemo.com/purchase.php-1", 823, 0, 0.0, 22.964763061968405, 7, 2729, 13.0, 19.0, 22.0, 299.1599999999994, 1.3929580301576259, 0.35417991605862276, 1.2065954812009905], "isController": false}, {"data": ["https://blazedemo.com/purchase.php-0", 823, 0, 0.0, 398.48845686512743, 314, 6651, 340.0, 375.6, 573.8, 1798.5999999999983, 1.3921757355441242, 9.129494294384271, 1.2364985622571518], "isController": false}, {"data": ["Test", 725, 1, 0.13793103448275862, 4511.841379310346, 2090, 51678, 3620.0, 6203.999999999998, 8035.699999999995, 19810.66000000001, 1.3187740676267343, 930.5984932807323, 26.18646358284993], "isController": true}, {"data": ["https://blazedemo.com/reserve.php", 832, 0, 0.0, 1415.3173076923076, 840, 16082, 1035.0, 2041.7, 3475.999999999998, 7785.129999999998, 1.3939570621014574, 395.6604728930222, 6.771333671455881], "isController": false}, {"data": ["Transaction Controller", 216, 1, 0.46296296296296297, 4842.77314814815, 960, 75903, 3628.5, 6072.3, 7607.599999999991, 47515.659999999574, 0.35968886912820414, 242.38073617102455, 6.846221573026832], "isController": true}, {"data": ["https://blazedemo.com/confirmation.php-5", 729, 0, 0.0, 328.7325102880665, 234, 19859, 247.0, 313.0, 367.0, 1325.2000000000003, 1.288051861314449, 0.22036761545644565, 1.1408818732541066], "isController": false}, {"data": ["https://blazedemo.com/confirmation.php-4", 729, 0, 0.0, 305.24691358024717, 234, 15348, 247.0, 306.0, 320.5, 1178.3000000000186, 1.288045033870814, 0.22290976760858272, 1.1408758258992462], "isController": false}, {"data": ["https://blazedemo.com/confirmation.php-3", 729, 0, 0.0, 315.71604938271577, 234, 15345, 249.0, 308.0, 326.5, 1316.0, 1.2880382064995575, 0.22160932555563212, 1.1408697786084947], "isController": false}, {"data": ["https://blazedemo.com/confirmation.php-2", 729, 0, 0.0, 297.3100137174215, 235, 7316, 249.0, 307.0, 365.0, 1311.4, 1.2880291034504692, 0.22153184029145856, 1.1383460338112057], "isController": false}, {"data": ["https://blazedemo.com/confirmation.php-1", 729, 0, 0.0, 82.48834019204403, 9, 15051, 17.0, 30.0, 37.0, 1036.5000000000002, 1.2885709588982983, 0.32753353499292076, 1.116174258342569], "isController": false}, {"data": ["https://blazedemo.com/confirmation.php-0", 729, 0, 0.0, 482.8271604938273, 319, 40862, 350.0, 433.0, 652.5, 2407.1000000000095, 1.2877355990885164, 7.268877735775733, 1.2952809248644257], "isController": false}, {"data": ["https://blazedemo.com/login", 717, 0, 0.0, 1509.9623430962333, 897, 16240, 1188.0, 2030.2, 2467.5, 8106.140000000001, 1.2616642354261944, 520.8908717212347, 5.4906231908667475], "isController": false}]}, function(index, item){
        switch(index){
            // Errors pct
            case 3:
                item = item.toFixed(2) + '%';
                break;
            // Mean
            case 4:
            // Mean
            case 7:
            // Median
            case 8:
            // Percentile 1
            case 9:
            // Percentile 2
            case 10:
            // Percentile 3
            case 11:
            // Throughput
            case 12:
            // Kbytes/s
            case 13:
            // Sent Kbytes/s
                item = item.toFixed(2);
                break;
        }
        return item;
    }, [[0, 0]], 0, summaryTableHeader);

    // Create error table
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": [{"data": ["Non HTTP response code: org.apache.http.NoHttpResponseException/Non HTTP response message: blazedemo.com:443 failed to respond", 1, 100.0, 0.004759411736709343], "isController": false}]}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 21011, 1, "Non HTTP response code: org.apache.http.NoHttpResponseException/Non HTTP response message: blazedemo.com:443 failed to respond", 1, "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": ["https://blazedemo.com/purchase.php", 824, 1, "Non HTTP response code: org.apache.http.NoHttpResponseException/Non HTTP response message: blazedemo.com:443 failed to respond", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});

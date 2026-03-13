//Filtering for tables with "overload" functionality

var input_1 = document.getElementById("filter-1");
var input_2 = document.getElementById("filter-2");
var input_3 = document.getElementById("filter-3");
var input_4 = document.getElementById("filter-4");
var input_5 = document.getElementById("filter-5");
var input_6 = document.getElementById("filter-6");
var input_7 = document.getElementById("filter-7");
var table = document.getElementById("filterTable");
var table2 = document.getElementById("filterTable2");

//Filter only one column
function filter1() {
  let filter_1 = input_1.value.toLowerCase();
  let tr = table.rows;
  for (let i = 0; i < tr.length; i++) {
    td = tr[i].cells;
    td_1 = td[0].innerText;
    if (td_1.toLowerCase().indexOf(filter_1) > -1) {
      tr[i].style.display = "";
    } else
      tr[i].style.display = "none";
  }
}

//Filter for two columns
function filter2() {
  let filter_1 = input_1.value.toLowerCase();
  let filter_2 = input_2.value.toLowerCase();
  let tr = table.rows;
  for (let i = 0; i < tr.length; i++) {
    td = tr[i].cells;
    td_1 = td[0].innerText;
    td_2 = td[1].innerText;
    if (td_1.toLowerCase().indexOf(filter_1) > -1 && td_2.toLowerCase().indexOf(filter_2) > -1) {
      tr[i].style.display = "";
    } else
      tr[i].style.display = "none";
  }
}

//Filter for three columns
function filter3() {
  let filter_1 = input_1.value.toLowerCase();
  let filter_2 = input_2.value.toLowerCase();
  let filter_3 = input_3.value.toLowerCase();
  let tr = table.rows;
  for (let i = 0; i < tr.length; i++) {
    td = tr[i].cells;
    td_1 = td[0].innerText;
    td_2 = td[1].innerText;
    td_3 = td[2].innerText;
    if (td_1.toLowerCase().indexOf(filter_1) > -1 && td_2.toLowerCase().indexOf(filter_2) > -1 && td_3.toLowerCase().indexOf(filter_3) > -1) {
      tr[i].style.display = "";
    } else
      tr[i].style.display = "none";
  }
}

//Filter for four columns
function filter4() {
  let filter_1 = input_1.value.toLowerCase();
  let filter_2 = input_2.value.toLowerCase();
  let filter_3 = input_3.value.toLowerCase();
  let filter_4 = input_4.value.toLowerCase();
  let tr = table.rows;
  for (let i = 0; i < tr.length; i++) {
    td = tr[i].cells;
    td_1 = td[0].innerText;
    td_2 = td[1].innerText;
    td_3 = td[2].innerText;
    td_4 = td[3].innerText;
    if (td_1.toLowerCase().indexOf(filter_1) > -1 && td_2.toLowerCase().indexOf(filter_2) > -1 && td_3.toLowerCase().indexOf(filter_3) > -1 && td_4.toLowerCase().indexOf(filter_4) > -1) {
      tr[i].style.display = "";
    } else
      tr[i].style.display = "none";
  }
}

//Filter for four columns if there is already another filter4() on the page
function filter4_2() {
  let filter_1 = input_4.value.toLowerCase();
  let filter_2 = input_5.value.toLowerCase();
  let filter_3 = input_6.value.toLowerCase();
  let filter_4 = input_7.value.toLowerCase();
  let tr = table2.rows;
  for (let i = 0; i < tr.length; i++) {
    td = tr[i].cells;
    td_1 = td[0].innerText;
    td_2 = td[1].innerText;
    td_3 = td[2].innerText;
    td_4 = td[3].innerText;
    if (td_1.toLowerCase().indexOf(filter_1) > -1 && td_2.toLowerCase().indexOf(filter_2) > -1 && td_3.toLowerCase().indexOf(filter_3) > -1 && td_4.toLowerCase().indexOf(filter_4) > -1) {
      tr[i].style.display = "";
    } else
      tr[i].style.display = "none";
  }
}

//Filter for five columns
function filter5() {
  let filter_1 = input_1.value.toLowerCase();
  let filter_2 = input_2.value.toLowerCase();
  let filter_3 = input_3.value.toLowerCase();
  let filter_4 = input_4.value.toLowerCase();
  let filter_5 = input_5.value.toLowerCase();
  let tr = table.rows;
  for (let i = 0; i < tr.length; i++) {
    td = tr[i].cells;
    td_1 = td[0].innerText;
    td_2 = td[1].innerText;
    td_3 = td[2].innerText;
    td_4 = td[3].innerText;
    td_5 = td[4].innerText;
    if (td_1.toLowerCase().indexOf(filter_1) > -1 && td_2.toLowerCase().indexOf(filter_2) > -1 && td_3.toLowerCase().indexOf(filter_3) > -1 && td_4.toLowerCase().indexOf(filter_4) > -1 && td_5.toLowerCase().indexOf(filter_5) > -1) {
      tr[i].style.display = "";
    } else
      tr[i].style.display = "none";
  }
}

//Filter for six columns
function filter6() {
    let filter_1 = input_1.value.toLowerCase();
    let filter_2 = input_2.value.toLowerCase();
    let filter_3 = input_3.value.toLowerCase();
    let filter_4 = input_4.value.toLowerCase();
    let filter_5 = input_5.value.toLowerCase();
    let filter_6 = input_6.value.toLowerCase();
    let tr = table.rows;
    for (let i = 0; i < tr.length; i++) {
      td = tr[i].cells;
      td_1 = td[0].innerText;
      td_2 = td[1].innerText;
      td_3 = td[2].innerText;
      td_4 = td[3].innerText;
      td_5 = td[4].innerText;
      td_6 = td[5].innerText;
      if (td_1.toLowerCase().indexOf(filter_1) > -1 && td_2.toLowerCase().indexOf(filter_2) > -1 && td_3.toLowerCase().indexOf(filter_3) > -1 && td_4.toLowerCase().indexOf(filter_4) > -1 && td_5.toLowerCase().indexOf(filter_5) > -1 && td_6.toLowerCase().indexOf(filter_6) > -1) {
        tr[i].style.display = "";
      } else
        tr[i].style.display = "none";
    }
  }

function prepareEmployerData(
    tableData1, data, formData,
    selectValTimezones, selectValCountries, comment, other_rules,$
) {
    tableData1.length = 0;
    data.length = 0;
    for (var pair of formData.entries()) {
      // console.log(pair[0] + ': ' + pair[1]);
      if (pair[0] == "disallowed_countries") {
        data[pair[0]] = $("#countryselect").select2("val");
      } else if (pair[0] == "allowed_timezones") {
        console.log(selectValTimezones);
        data[pair[0]] = selectValTimezones;
      } else if (pair[0] == "comment") {
        data["comment"] = comment;
      } else if (pair[0] == "other_rules") {
        data["other_rules"] = other_rules;
      } else if (pair[0] == "legal_entity") {
        data[pair[0]] = $("#countryselect3").select2("val");
      }
      
      else {
        data[pair[0]] = pair[1];
      }
    }

    tableData1.push({"key": "Name", "value": data["name"]});
    tableData1.push({"key": "E-Mail", "value": data["email"]});
    tableData1.push({"key": "Country", "value": data["country"]});
    tableData1.push({"key": "Address", "value": data["address"]});
    tableData1.push({"key": "City", "value": data["city"]});
    tableData1.push({"key": "Industry", "value": data["industry"]});
    tableData1.push({"key": "Employees", "value": data["employees"]});
    tableData1.push({"key": "Number of allowed days", "value": data["allowed_days"]});
    if (!("disallowed_countries" in data)) {
      data["disallowed_countries"] = [];
      tableData1.push({"key": "No-Go countries", "value": []});
    } else {
      tableData1.push({"key": "No-Go countries", "value": data["disallowed_countries"]});
    }
    tableData1.push({"key": "Allowed timezones", "value": data["allowed_timezones"]});
    tableData1.push({
      "key": "Max. Return-to-office time in hours",
      "value": data["allowed_coming_home_span"]
    });
    tableData1.push({"key": "Other rules", "value": data["other_rules"]});
    tableData1.push({"key": "Legal entity", "value": data["legal_entity"]});
}

export default prepareEmployerData;

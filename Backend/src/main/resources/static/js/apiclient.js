var apiclient = (function () {

    var getBlueprintsByAuthor = function (author, callback) {
        $.get("/blueprints/" + author, function (data) {
            callback(data);
        }).fail(function () {
            alert("No se pudieron obtener los planos del autor: " + author);
            callback([]);
        });
    };

    var getBlueprintsByNameAndAuthor = function (author, name, callback) {
        $.get("/blueprints/" + author + "/" + name, function (data) {
            callback(data);
        }).fail(function () {
            alert("No se pudo obtener el plano " + name + " del autor: " + author);
            callback(null);
        });
    };

    return {
        getBlueprintsByAuthor: getBlueprintsByAuthor,
        getBlueprintsByNameAndAuthor: getBlueprintsByNameAndAuthor
    };

})();

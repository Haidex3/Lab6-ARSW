var apimock = (function () {
    var mockdata = [];

    mockdata["juan"] = [
        {author: "juan", name: "plano1", points: [{x:10, y:10}, {x:20, y:20}, {x:30, y:30}]},
        {author: "juan", name: "plano2", points: [{x:15, y:15}, {x:25, y:25}]}
    ];

    mockdata["maria"] = [
        {author: "maria", name: "planoA", points: [{x:5, y:5}, {x:50, y:50}, {x:70, y:80}]},
        {author: "maria", name: "planoB", points: [{x:10, y:60}, {x:40, y:40}, {x:80, y:90}, {x:100, y:120}]}
    ];

    return {
        getBlueprintsByAuthor: function (author, callback) {
            callback(mockdata[author]);
        }
    };
})();
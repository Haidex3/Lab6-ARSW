var app = (function () {

    var datasource = apimock;
    var author = "";
    var blueprintsList = [];

    var setAuthor = function (auth) {
        author = auth;
    };

    var updateBlueprints = function (auth) {
        author = auth;
        $("#authorName").text(author);

        datasource.getBlueprintsByAuthor(author, function (data) {
            blueprintsList = data.map(function (bp) {
                return { name: bp.name, points: bp.points.length };
            });

            var tbody = $("#blueprintsTable tbody");
            tbody.empty();

            blueprintsList.map(function (bp) {
                tbody.append(
                    "<tr>" +
                        "<td>" + bp.name + "</td>" +
                        "<td>" + bp.points + "</td>" +
                        "<td><button class='btn btn-sm btn-info draw-btn' data-name='" + bp.name + "'>Open</button></td>" +
                    "</tr>"
                );
            });

            var total = blueprintsList.reduce(function (acc, bp) {
                return acc + bp.points;
            }, 0);

            $("#totalPoints").text(total);

            $(".draw-btn").click(function () {
                var bpName = $(this).data("name");
                drawBlueprint(author, bpName);
            });
        });
    };

    var drawBlueprint = function (auth, bpname) {
        datasource.getBlueprintsByNameAndAuthor(auth, bpname, function (bp) {
            var canvas = document.getElementById("blueprintCanvas");
            var ctx = canvas.getContext("2d");

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            if (bp && bp.points.length > 0) {
                ctx.beginPath();
                ctx.moveTo(bp.points[0].x, bp.points[0].y);

                for (var i = 1; i < bp.points.length; i++) {
                    ctx.lineTo(bp.points[i].x, bp.points[i].y);
                }

                ctx.stroke();
            }

            $("#currentBlueprint").text(bp ? bp.name : "");
        });
    };

    return {
        setAuthor: setAuthor,
        updateBlueprints: updateBlueprints,
        drawBlueprint: drawBlueprint
    };

})();

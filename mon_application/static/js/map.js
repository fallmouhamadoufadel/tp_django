const URL_ETABLISSEMENTS = "/mon_application/geojson_data";
const URL_COMMUNES = "/mon_application/geojson_communes";

const COULEURS = {
    "Hôpital public": "#e92525",
    "Hôpital privé": "#e92525",
    "Centre de santé": "#247bcc",
    "Poste de santé": "#1cdd46",
    "Centre médico social": "#9E9E9E"
};
const COULEUR_DEFAUT = "#2b4d63";

const LEGENDE_ETABLISSEMENTS = [
    { libelle: "Hôpital", couleur: "#e92525" },
    { libelle: "Centre de santé", couleur: "#247bcc" },
    { libelle: "Poste de santé", couleur: "#1cdd46" },
    { libelle: "Centre médico social", couleur: "#9E9E9E" }
];

const getColorByType = (type) => COULEURS[type] || COULEUR_DEFAUT;

const styleEtablissement = (feature) => ({
    radius: 7,
    fillColor: getColorByType(feature.properties.categorie_nom),
    weight: 2,
    opacity: 1,
    color: "black",
    dashArray: "3",
    fillOpacity: 0.9
});

const styleCommune = () => ({
    fillColor: "#f3e9c6",
    fillOpacity: 0.35,
    color: "#5a4a1a",
    weight: 1.5,
    opacity: 1
});

const styleCommuneSurvol = {
    fillColor: "#ffd54f",
    fillOpacity: 0.6,
    color: "#000",
    weight: 3
};

function creerLegende() {
    const legende = L.control({ position: "bottomright" });

    legende.onAdd = function () {
        const div = L.DomUtil.create("div", "info legend");
        div.style.background = "white";
        div.style.padding = "8px 10px";
        div.style.borderRadius = "6px";
        div.style.boxShadow = "0 0 6px rgba(0,0,0,.3)";
        div.style.lineHeight = "1.6";

        let html = `<h4 style="margin:0 0 6px 0;">Établissements sanitaires</h4>`;

        LEGENDE_ETABLISSEMENTS.forEach(({ libelle, couleur }) => {
            html += `
                <div>
                    <span style="display:inline-block;width:12px;height:12px;
                                 border-radius:50%;background:${couleur};
                                 border:1px solid #000;margin-right:8px;
                                 vertical-align:middle;"></span>
                    ${libelle}
                </div>`;
        });

        html += `
            <h4 style="margin:10px 0 6px 0;">Limites</h4>
            <div>
                <span style="display:inline-block;width:14px;height:14px;
                             background:#f3e9c6;border:1.5px solid #5a4a1a;
                             margin-right:8px;vertical-align:middle;"></span>
                Communes
            </div>`;

        div.innerHTML = html;
        return div;
    };

    return legende;
}

function chargerGeoJSON(url) {
    return fetch(url).then((response) => {
        if (!response.ok) {
            throw new Error(`Erreur HTTP ${response.status} sur ${url}`);
        }
        return response.json();
    });
}

window.addEventListener("map:init", function (event) {
    const map = event.detail.map;
    const lc = map.layerscontrol;

    map.createPane("panneauCommunes");
    map.getPane("panneauCommunes").style.zIndex = 350;

    Promise.all([
        chargerGeoJSON(URL_COMMUNES),
        chargerGeoJSON(URL_ETABLISSEMENTS)
    ])
    .then(([dataCommunes, dataEtablissements]) => {
        let coucheCommunes;
        coucheCommunes = L.geoJSON(dataCommunes, {
            pane: "panneauCommunes",
            style: styleCommune,
            onEachFeature: function (feature, layer) {
                const nom = feature.properties.nom;

                layer.bindPopup(`<b>Commune : ${nom}</b>`);
                layer.bindTooltip(nom, { sticky: true });

                layer.on({
                    mouseover: (ev) => {
                        ev.target.setStyle(styleCommuneSurvol);
                        ev.target.bringToFront();
                    },
                    mouseout: (ev) => coucheCommunes.resetStyle(ev.target)
                });
            }
        });

        const coucheEtablissements = L.geoJSON(dataEtablissements, {
            pointToLayer: (feature, latlng) =>
                L.circleMarker(latlng, styleEtablissement(feature)),
            onEachFeature: function (feature, layer) {
                const { nom, categorie_nom } = feature.properties;
                layer.bindPopup(`<b>${nom}</b><br>${categorie_nom}`);
            }
        });

        coucheCommunes.addTo(map);
        coucheEtablissements.addTo(map);

        lc.addOverlay(coucheCommunes, "Communes");
        lc.addOverlay(coucheEtablissements, "Établissements");

        const emprise = coucheCommunes.getBounds();
        if (emprise.isValid()) {
            map.fitBounds(emprise);
        }

        creerLegende().addTo(map);
    })
    .catch((err) => {
        console.error("Chargement de la carte impossible :", err);
    });
});

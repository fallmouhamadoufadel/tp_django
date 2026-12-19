const data = {
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "properties": {
        "nom": "Bubliotheque"
      },
      "geometry": {
        "type": "Point",
        "coordinates": [
          -16.9636198,
          14.7911597
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "nom": "UFR SES"
      },
      "geometry": {
        "type": "Point",
        "coordinates": [
          -16.9621571,
          14.7916412
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "nom": "Laboratoire"
      },
      "geometry": {
        "type": "Point",
        "coordinates": [
          -16.9611829,
          14.7921433
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "nom": "Rectorat"
      },
      "geometry": {
        "type": "Point",
        "coordinates": [
          -16.960079,
          14.791472
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "nom": "Bloc Administration URF SI"
      },
      "geometry": {
        "type": "Point",
        "coordinates": [
          -16.9610645,
          14.7913308
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "nom": "Bloc pedagogique UFR SI"
      },
      "geometry": {
        "type": "Point",
        "coordinates": [
          -16.9616971,
          14.7907721
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "nom": "Pedagogique IUT"
      },
      "geometry": {
        "type": "Point",
        "coordinates": [
          -16.9623906,
          14.790431
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "nom": "Amphi UIT"
      },
      "geometry": {
        "type": "Point",
        "coordinates": [
          -16.9626522,
          14.7902134
        ]
      }
    }
  ]
};

const legend = L.control({ position: 'bottomright' });

legend.onAdd = function (map) {

    const div = L.DomUtil.create('div', 'info legend');

    const couleurs = {
        "Hôpital": "#e92525",
        "Centre de santé": "#247bcc",
        "Poste de santé": "#1cdd46",
        "Centre médico social": "#9E9E9E"
    };

    div.innerHTML = "<h4>Établissements sanitaires</h4>";

    for (const categorie in couleurs) {

        div.innerHTML += `
            <div style={background:"white"}>
                <span style="
                    display:inline-block;
                    width:12px;
                    height:12px;
                    border-radius:50%;
                    background:${couleurs[categorie]};
                    margin-right:8px;
                "></span>
                ${categorie}
            </div>
        `;
    }

    return div;
};


////////////////////////////////////////////////////
// Helper functions
const getColorByType = (type) => {
    const colors = {
        'Hôpital privé': '#e92525',
        'Hôpital public': '#e92525',
        'Centre de santé': '#247bcc',
        'Poste de santé': '#1cdd46',
        'Centre médico social': '#9E9E9E'
    };
    return colors[type] || '#2b4d63';
};

const styleFunction = (feature) => {
    return {
        fillColor: getColorByType(feature.properties.categorie_nom),
        weight: 2,
        opacity: 1,
        color: 'black',
        dashArray: '3',
        fillOpacity: 0.9
    };
};

//const etablissements = JSON.parse(document.getElementById('etablissements').textContent);

window.addEventListener('map:init', function(e) {
    const map = e.detail.map;
    const lc = map.layerscontrol;

    // Initialisation de la carte
    fetch("/mon_application/geojson_data/")
    .then(response => {
      if (!response.ok) throw new Error("Erreur HTTP");
      return response.json();
    })
    .then(data => {
      const etaBlissement = L.geoJSON(data,{
                pointToLayer(feature, latlng) {
                    return L.circleMarker(latlng, styleFunction(feature));
                    },
                onEachFeature: function (feature, layer) {
                    const nom = feature.properties.nom;
                    layer.bindPopup(`<b>${nom}</b>`);
                }
    });
        etaBlissement.addTo(map)
        lc.addOverlay(etaBlissement, 'Établissements');
        map.fitBounds(etaBlissement.getBounds()); 
        legend.addTo(map);

        })
                
    });
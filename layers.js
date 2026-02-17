ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32636").setExtent([765190.768113, 98732.783175, 766485.267902, 99358.104384]);
var wms_layers = [];


        var lyr_GoogleSatelliteHybrid_0 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_LAND_PARCELS_1 = new ol.format.GeoJSON();
var features_LAND_PARCELS_1 = format_LAND_PARCELS_1.readFeatures(json_LAND_PARCELS_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32636'});
var jsonSource_LAND_PARCELS_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LAND_PARCELS_1.addFeatures(features_LAND_PARCELS_1);
var lyr_LAND_PARCELS_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LAND_PARCELS_1, 
                style: style_LAND_PARCELS_1,
                popuplayertitle: 'LAND_PARCELS',
                interactive: true,
                title: '<img src="styles/legend/LAND_PARCELS_1.png" /> LAND_PARCELS'
            });

lyr_GoogleSatelliteHybrid_0.setVisible(true);lyr_LAND_PARCELS_1.setVisible(true);
var layersList = [lyr_GoogleSatelliteHybrid_0,lyr_LAND_PARCELS_1];
lyr_LAND_PARCELS_1.set('fieldAliases', {'fid': 'fid', 'FIELD_NAME': 'FIELD_NAME', 'OWNER': 'OWNER', 'AREA': 'AREA', });
lyr_LAND_PARCELS_1.set('fieldImages', {'fid': '', 'FIELD_NAME': '', 'OWNER': '', 'AREA': '', });
lyr_LAND_PARCELS_1.set('fieldLabels', {'fid': 'no label', 'FIELD_NAME': 'inline label - always visible', 'OWNER': 'inline label - always visible', 'AREA': 'inline label - always visible', });
lyr_LAND_PARCELS_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
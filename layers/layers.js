var wms_layers = [];


        var lyr_Positronretina_0 = new ol.layer.Tile({
            'title': 'Positron (retina)',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 3.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}@2x.png'
            })
        });
var format_Batas_Administrasi_Kediri_1 = new ol.format.GeoJSON();
var features_Batas_Administrasi_Kediri_1 = format_Batas_Administrasi_Kediri_1.readFeatures(json_Batas_Administrasi_Kediri_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Batas_Administrasi_Kediri_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Batas_Administrasi_Kediri_1.addFeatures(features_Batas_Administrasi_Kediri_1);
var lyr_Batas_Administrasi_Kediri_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Batas_Administrasi_Kediri_1, 
                style: style_Batas_Administrasi_Kediri_1,
                popuplayertitle: 'Batas_Administrasi_Kediri',
                interactive: false,
                title: '<img src="styles/legend/Batas_Administrasi_Kediri_1.png" /> Batas_Administrasi_Kediri'
            });
var format_Clipped800_2 = new ol.format.GeoJSON();
var features_Clipped800_2 = format_Clipped800_2.readFeatures(json_Clipped800_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Clipped800_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Clipped800_2.addFeatures(features_Clipped800_2);
var lyr_Clipped800_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Clipped800_2, 
                style: style_Clipped800_2,
                popuplayertitle: 'Clipped 800',
                interactive: false,
                title: '<img src="styles/legend/Clipped800_2.png" /> Clipped 800'
            });
var format_Clipped400_3 = new ol.format.GeoJSON();
var features_Clipped400_3 = format_Clipped400_3.readFeatures(json_Clipped400_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Clipped400_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Clipped400_3.addFeatures(features_Clipped400_3);
var lyr_Clipped400_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Clipped400_3, 
                style: style_Clipped400_3,
                popuplayertitle: 'Clipped 400',
                interactive: false,
                title: '<img src="styles/legend/Clipped400_3.png" /> Clipped 400'
            });
var format_Clippedareakomersial_4 = new ol.format.GeoJSON();
var features_Clippedareakomersial_4 = format_Clippedareakomersial_4.readFeatures(json_Clippedareakomersial_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Clippedareakomersial_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Clippedareakomersial_4.addFeatures(features_Clippedareakomersial_4);
var lyr_Clippedareakomersial_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Clippedareakomersial_4, 
                style: style_Clippedareakomersial_4,
                popuplayertitle: 'Clipped area komersial',
                interactive: false,
                title: '<img src="styles/legend/Clippedareakomersial_4.png" /> Clipped area komersial'
            });
var format_Clippedareapublik_5 = new ol.format.GeoJSON();
var features_Clippedareapublik_5 = format_Clippedareapublik_5.readFeatures(json_Clippedareapublik_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Clippedareapublik_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Clippedareapublik_5.addFeatures(features_Clippedareapublik_5);
var lyr_Clippedareapublik_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Clippedareapublik_5, 
                style: style_Clippedareapublik_5,
                popuplayertitle: 'Clipped area publik',
                interactive: false,
                title: '<img src="styles/legend/Clippedareapublik_5.png" /> Clipped area publik'
            });
var format_Clippedareaperumahan_6 = new ol.format.GeoJSON();
var features_Clippedareaperumahan_6 = format_Clippedareaperumahan_6.readFeatures(json_Clippedareaperumahan_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Clippedareaperumahan_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Clippedareaperumahan_6.addFeatures(features_Clippedareaperumahan_6);
var lyr_Clippedareaperumahan_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Clippedareaperumahan_6, 
                style: style_Clippedareaperumahan_6,
                popuplayertitle: 'Clipped area perumahan',
                interactive: false,
                title: '<img src="styles/legend/Clippedareaperumahan_6.png" /> Clipped area perumahan'
            });
var format_Halte_7 = new ol.format.GeoJSON();
var features_Halte_7 = format_Halte_7.readFeatures(json_Halte_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Halte_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Halte_7.addFeatures(features_Halte_7);
var lyr_Halte_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Halte_7, 
                style: style_Halte_7,
                popuplayertitle: 'Halte',
                interactive: true,
                title: '<img src="styles/legend/Halte_7.png" /> Halte'
            });

lyr_Positronretina_0.setVisible(true);lyr_Batas_Administrasi_Kediri_1.setVisible(true);lyr_Clipped800_2.setVisible(true);lyr_Clipped400_3.setVisible(true);lyr_Clippedareakomersial_4.setVisible(true);lyr_Clippedareapublik_5.setVisible(true);lyr_Clippedareaperumahan_6.setVisible(true);lyr_Halte_7.setVisible(true);
var layersList = [lyr_Positronretina_0,lyr_Batas_Administrasi_Kediri_1,lyr_Clipped800_2,lyr_Clipped400_3,lyr_Clippedareakomersial_4,lyr_Clippedareapublik_5,lyr_Clippedareaperumahan_6,lyr_Halte_7];
lyr_Batas_Administrasi_Kediri_1.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'WADMKD': 'WADMKD', 'WADMKC': 'WADMKC', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'SUMBER': 'SUMBER', 'LUASHA': 'LUASHA', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'Luas ': 'Luas ', });
lyr_Clipped800_2.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'Name': 'Name', 'REMARK': 'REMARK', 'type': 'type', 'start': 'start', 'area': 'area', 'perimeter': 'perimeter', 'Luas': 'Luas', });
lyr_Clipped400_3.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'Name': 'Name', 'REMARK': 'REMARK', 'type': 'type', 'start': 'start', 'area': 'area', 'perimeter': 'perimeter', 'Luas': 'Luas', });
lyr_Clippedareakomersial_4.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'Luas': 'Luas', 'Luas Area': 'Luas Area', 'Persentase': 'Persentase', });
lyr_Clippedareapublik_5.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'Luas': 'Luas', 'Luas Area': 'Luas Area', 'Persentase': 'Persentase', });
lyr_Clippedareaperumahan_6.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'Luas': 'Luas', 'Luas Area': 'Luas Area', 'Persentase': 'Persentase', });
lyr_Halte_7.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'Name': 'Name', 'REMARK': 'REMARK', 'Foto': 'Foto', 'Clipped area publik_Luas Area': 'Clipped area publik_Luas Area', 'Clipped area komersial_Luas Area': 'Clipped area komersial_Luas Area', 'Clipped area perumahan_Luas Area': 'Clipped area perumahan_Luas Area', });
lyr_Batas_Administrasi_Kediri_1.set('fieldImages', {'fid': '', 'OBJECTID': '', 'WADMKD': '', 'WADMKC': '', 'WADMKK': '', 'WADMPR': '', 'SUMBER': '', 'LUASHA': '', 'Shape_Leng': '', 'Shape_Area': '', 'Luas ': '', });
lyr_Clipped800_2.set('fieldImages', {'fid': '', 'OBJECTID': '', 'Name': '', 'REMARK': '', 'type': '', 'start': '', 'area': '', 'perimeter': '', 'Luas': '', });
lyr_Clipped400_3.set('fieldImages', {'fid': '', 'OBJECTID': '', 'Name': '', 'REMARK': '', 'type': '', 'start': '', 'area': '', 'perimeter': '', 'Luas': '', });
lyr_Clippedareakomersial_4.set('fieldImages', {'fid': '', 'Name': '', 'Luas': '', 'Luas Area': '', 'Persentase': '', });
lyr_Clippedareapublik_5.set('fieldImages', {'fid': '', 'Name': '', 'Luas': '', 'Luas Area': '', 'Persentase': '', });
lyr_Clippedareaperumahan_6.set('fieldImages', {'fid': '', 'Name': '', 'Luas': '', 'Luas Area': '', 'Persentase': '', });
lyr_Halte_7.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'Name': 'ExternalResource', 'REMARK': 'TextEdit', 'Foto': 'ExternalResource', 'Clipped area publik_Luas Area': 'TextEdit', 'Clipped area komersial_Luas Area': 'TextEdit', 'Clipped area perumahan_Luas Area': 'TextEdit', });
lyr_Batas_Administrasi_Kediri_1.set('fieldLabels', {'fid': 'header label - visible with data', 'OBJECTID': 'no label', 'WADMKD': 'no label', 'WADMKC': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'SUMBER': 'no label', 'LUASHA': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'Luas ': 'no label', });
lyr_Clipped800_2.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'Name': 'no label', 'REMARK': 'no label', 'type': 'no label', 'start': 'no label', 'area': 'no label', 'perimeter': 'no label', 'Luas': 'no label', });
lyr_Clipped400_3.set('fieldLabels', {'fid': 'hidden field', 'OBJECTID': 'no label', 'Name': 'no label', 'REMARK': 'no label', 'type': 'no label', 'start': 'no label', 'area': 'no label', 'perimeter': 'no label', 'Luas': 'no label', });
lyr_Clippedareakomersial_4.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'Luas': 'no label', 'Luas Area': 'no label', 'Persentase': 'no label', });
lyr_Clippedareapublik_5.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'Luas': 'no label', 'Luas Area': 'no label', 'Persentase': 'no label', });
lyr_Clippedareaperumahan_6.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'Luas': 'no label', 'Luas Area': 'no label', 'Persentase': 'no label', });
lyr_Halte_7.set('fieldLabels', {'fid': 'hidden field', 'OBJECTID': 'hidden field', 'Name': 'header label - always visible', 'REMARK': 'hidden field', 'Foto': 'header label - always visible', 'Clipped area publik_Luas Area': 'header label - always visible', 'Clipped area komersial_Luas Area': 'header label - always visible', 'Clipped area perumahan_Luas Area': 'header label - always visible', });
lyr_Halte_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
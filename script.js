/*
var collection = ee.ImageCollection('COPERNICUS/S5P/OFFL/L3_NO2')
  .select('tropospheric_NO2_column_number_density')
  .filterDate('2019-06-01', '2019-06-06');


var band_viz = {
  min: 0,
  max: 0.0002,
  palette: ['black', 'blue', 'purple', 'cyan', 'green', 'yellow', 'red']
};
*/


//Map.setCenter(65.27, 24.11, 4);
// Load country boundaries
//var countries = ee.FeatureCollection("USDOS/LSIB_SIMPLE/2017");
// Filter Portugal
//var portugal = countries.filter(ee.Filter.eq('country_na', 'Portugal'));


// Display boundary
//Map.addLayer(portugal, {color: 'red'}, 'Portugal Boundary');

//Map.addLayer(collection.mean(), band_viz, 'S5P N02');


// Center map on Portugal
//Map.centerObject(portugal, 6);



// Calculate mean NO2
//var meanNO2 = collection.mean();

// Clip the image to Portugal
//var portugalNO2 = meanNO2.clip(portugal);

// Display only Portugal
//Map.addLayer(portugalNO2, band_viz, 'S5P NO2 Portugal');





/*


// Define a point (example: Lisbon, Portugal)
//var point = ee.Geometry.Point([-9.1393, 38.7223]);

// Port of Sines
var point = ee.Geometry.Point([-8.8667,37.9500]);


// Show the point on the map
Map.centerObject(point, 8);
Map.addLayer(point, {color: 'red'}, 'Selected Point');

// Load Sentinel-5P NO2 dataset
var NO2 = ee.ImageCollection('COPERNICUS/S5P/OFFL/L3_NO2')
            .select('tropospheric_NO2_column_number_density')
            .filterDate('2024-01-01', '2024-12-31')
            .filterBounds(point);



// Create time series chart
var chart = ui.Chart.image.series({
  imageCollection: NO2,
  region: point,
  reducer: ee.Reducer.mean(),
  scale: 1000
})
.setOptions({
  title: 'Sentinel-5P NO2 Time Series (2024)',
  vAxis: {title: 'NO2 tropospheric column'},
  hAxis: {title: 'Date'}
});

print(chart);
*/
// Optional: visualize average NO2
//var meanNO2 = NO2.mean();

//Map.addLayer(meanNO2,  {min: 0, max: 0.0002, palette: ['black','blue','purple','cyan','green','yellow','red']},   'Mean NO2 2024');



// Working Code for S5P NO2 for Sines 2024
/*
// Function to extract NO2 value for each image
var extractPoint = function(image){
  
  var value = image.reduceRegion({
    reducer: ee.Reducer.mean(),
    geometry: point,
    scale: 1000
  });

  return ee.Feature(null, {
    date: image.date().format('YYYY-MM-dd'),
    NO2: value.get('tropospheric_NO2_column_number_density')
  });
};

// Apply function
var NO2_daily = NO2.map(extractPoint);

// Convert to FeatureCollection
var table = ee.FeatureCollection(NO2_daily);

// View table
//print('Daily NO2', table);
//print('First rows', table.limit(10));

// Export to Google Drive
Export.table.toDrive({
  collection: table,
  description: 'Sentinel5P_NO2_2024_point',
  fileFormat: 'CSV'
});

*/

/*
// Port of Sines
var point = ee.Geometry.Point([-8.8667, 37.9500]);

// Buffer around point
var region = point.buffer(7000);

Map.centerObject(point,8);
Map.addLayer(point,{color:'red'},'Point');

// Load Sentinel-5P NO2
var NO2 = ee.ImageCollection('COPERNICUS/S5P/OFFL/L3_NO2')
            .filterDate('2024-01-01','2024-12-31')
            .filterBounds(point)
            .map(function(img){
              
              // Filter cloudy pixels
              var cloudMask = img.select('cloud_fraction').lt(0.3);
              
              return img.updateMask(cloudMask);
            })
            .select('tropospheric_NO2_column_number_density');

// Function to extract NO2
var extractPoint = function(image){

  var value = image.reduceRegion({
    reducer: ee.Reducer.mean(),
    geometry: region,
    scale: 7000,
    maxPixels: 1e9
  });

  var no2 = ee.Algorithms.If(
      value.get('tropospheric_NO2_column_number_density'),
      value.get('tropospheric_NO2_column_number_density'),
      -9999
  );

  return ee.Feature(null,{
    date: image.date().format('YYYY-MM-dd'),
    NO2: no2
  });
};

// Apply extraction
var table = ee.FeatureCollection(NO2.map(extractPoint));

print(table.limit(10));

// Export
Export.table.toDrive({
  collection: table,
  description: 'Sentinel5P_NO2_2024_Sines',
  fileFormat: 'CSV'
});
*/



// Port of Sines
var point = ee.Geometry.Point([-8.8667, 37.9500]);

// Buffer around point
var region = point.buffer(7000);

Map.centerObject(point,8);
Map.addLayer(point,{color:'red'},'Point');

// Load Sentinel-5P NO2
var NO2 = ee.ImageCollection('COPERNICUS/S5P/OFFL/L3_CO')
            .filterDate('2024-01-01','2024-12-31')
            .filterBounds(point)
            .map(function(img){
              
              // Filter cloudy pixels
              var cloudMask = img.select('cloud_fraction').lt(0.3);
              
              return img.updateMask(cloudMask);
            })
            .select('tropospheric_CO_column_number_density');

// Function to extract NO2
var extractPoint = function(image){

  var value = image.reduceRegion({
    reducer: ee.Reducer.mean(),
    geometry: region,
    scale: 7000,
    maxPixels: 1e9
  });

  var no2 = ee.Algorithms.If(
      value.get('tropospheric_CO_column_number_density'),
      value.get('tropospheric_CO_column_number_density'),
      -9999
  );

  return ee.Feature(null,{
    date: image.date().format('YYYY-MM-dd'),
    NO2: no2
  });
};

// Apply extraction
var table = ee.FeatureCollection(NO2.map(extractPoint));

print(table.limit(10));

// Export
Export.table.toDrive({
  collection: table,
  description: 'Sentinel5P_NO2_2024_Sines',
  fileFormat: 'CSV'
});





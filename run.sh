
set -ex

docker build -t hui -f .config/Dockerfile --build-arg=grafana_version=12.0.0 .config/

docker run -ti --rm --name=grafanahui \
    -p3000:3000 --network=host \
    -v/home/korniltsev/p/profiles-drilldown/samples/provisioning-local/custom.ini:/etc/grafana/grafana.ini \
    -e GF_PATHS_CONFIG=/etc/grafana/grafana.ini \
    -v./dist:/var/lib/grafana/plugins/grafana-pyroscope-app \
    -v./samples/provisioning-local:/etc/grafana/provisioning \
     hui 

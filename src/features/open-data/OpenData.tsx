import { useEffect, useState } from 'react'
import { Icon } from '../../components/Icon'
import { integer } from '../../components/Labels'
import { demandUrl, loadDataManifest, manifestUrl, mapContextUrl, roadNetworkUrl } from '../../data'

type Manifest = Awaited<ReturnType<typeof loadDataManifest>>

export function OpenData() {
  const [manifest, setManifest] = useState<Manifest>()
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    void loadDataManifest().then(
      (data) => {
        if (active) setManifest(data)
      },
      () => {
        if (active) setError('The data manifest could not be loaded.')
      },
    )
    return () => {
      active = false
    }
  }, [])

  return (
    <div className="data-page page-frame">
      <div className="content-intro">
        <div className="place-line">
          <Icon name="data" size={15} /> Data provenance
        </div>
        <h1>Open Data</h1>
        <p>Trace the street geometry, model inputs, and assumptions behind each experiment.</p>
      </div>
      {!manifest && !error && (
        <div className="panel text-panel" role="status">
          Loading the local data manifest…
        </div>
      )}
      {error && (
        <div className="panel text-panel inline-error" role="alert">
          {error}
        </div>
      )}
      {manifest && (
        <section className="panel dataset-panel" aria-labelledby="data-network-heading">
          <div className="panel-heading">
            <h2 id="data-network-heading">
              <Icon name="map" size={17} /> Street network
            </h2>
            <span className="badge map-data-badge">
              <span />
              {manifest.network.source}
            </span>
          </div>
          <div className="text-panel">
            <p>{manifest.network.scope}</p>
            <dl className="descriptor-list">
              <div>
                <dt>Version</dt>
                <dd>{manifest.network.version}</dd>
              </div>
              <div>
                <dt>Source snapshot</dt>
                <dd>{manifest.network.sourceSnapshot}</dd>
              </div>
              <div>
                <dt>Generated</dt>
                <dd>{manifest.generatedAt}</dd>
              </div>
              <div>
                <dt>Road segments</dt>
                <dd>{integer.format(manifest.network.roadCount)}</dd>
              </div>
              <div>
                <dt>Directed links</dt>
                <dd>{integer.format(manifest.network.directedEdgeCount)}</dd>
              </div>
              <div>
                <dt>License</dt>
                <dd>{manifest.network.license}</dd>
              </div>
              <div>
                <dt>SHA-256</dt>
                <dd>
                  <code>{manifest.network.checksumSha256}</code>
                </dd>
              </div>
            </dl>
            <p>
              3D streets use OpenStreetMap building outlines. Heights come from mapped heights,
              floor counts or illustrative estimates. Moving vehicles show simulated traffic, with
              no live tracking.
            </p>
            <p>
              Terrain data courtesy of the U.S. Geological Survey via AWS Terrain Tiles. Contains
              modified Copernicus Sentinel data (2025). The 3D view exaggerates distant mountains.
              Trees, snow, building finishes and landmarks are illustrative.{' '}
              <a href={import.meta.env.BASE_URL + 'docs/TERRAIN.md'}>Terrain sources</a>
              {' · '}
              <a href={import.meta.env.BASE_URL + 'docs/LANDMARKS.md'}>Landmark sources</a>
            </p>
            <div className="dataset-links">
              <a href={`${import.meta.env.BASE_URL}data/city/index.json`} download="city.json">
                3D tile index <Icon name="download" size={15} />
              </a>
              <a href={manifest.network.sourceUrl}>
                Network source <Icon name="external" size={15} />
              </a>
              <a href={manifestUrl} download="manifest.json">
                Download manifest <Icon name="download" size={15} />
              </a>
              <a href={roadNetworkUrl} download="kathmandu-network.json">
                Road network <Icon name="download" size={15} />
              </a>
              <a href={mapContextUrl} download="kathmandu-context.geojson">
                Map context <Icon name="download" size={15} />
              </a>
              <a href={demandUrl} download="kathmandu-demand.json">
                Synthetic demand <Icon name="download" size={15} />
              </a>
              <a href={`${import.meta.env.BASE_URL}NOTICE.md`}>Licenses and notices</a>
            </div>
          </div>
        </section>
      )}
      <div className="data-categories">
        <section className="panel text-panel">
          <div className="place-line">Estimated</div>
          <h2>Road capacity</h2>
          <p>
            Capacity is an engineering assumption. Missing speeds and lanes use defaults for their
            road class.
          </p>
        </section>
        <section className="panel text-panel">
          <div className="place-line">Synthetic</div>
          <h2>Travel demand</h2>
          <p>
            {manifest?.demand.description ?? 'Trips are generated for model experiments.'}
            {manifest &&
              ` The dataset contains ${integer.format(manifest.demand.totalPcuPerHour)} passenger-car units per hour.`}
          </p>
        </section>
        <section className="panel text-panel">
          <div className="place-line">Hypothetical</div>
          <h2>Scenario edits</h2>
          <p>
            Road closures live in your local scenario and are applied to the modeled road network.
          </p>
        </section>
        <section className="panel text-panel">
          <div className="place-line">Observations</div>
          <h2>Current and historical traffic</h2>
          <p>
            No live or historical traffic observations are bundled. Traffic flows and travel times
            come from the selected model.
          </p>
        </section>
      </div>
    </div>
  )
}

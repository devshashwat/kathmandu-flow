import { Icon } from '../../components/Icon'

export function ModelLab() {
  return (
    <div className="lab-page page-frame">
      <div className="content-intro">
        <div className="place-line">
          <Icon name="flask" size={15} /> Traffic assignment
        </div>
        <h1>Model Lab</h1>
        <p>Compare the individual and collective costs of the same street network.</p>
      </div>
      <div className="data-categories">
        <section className="panel text-panel">
          <h2>User equilibrium</h2>
          <p>
            Travelers respond to congestion by choosing the route with the lowest time available to
            them. The equilibrium is reached when switching routes would save no traveler time.
          </p>
          <a href="#/playground">
            Try the assignment <Icon name="chevron" size={15} />
          </a>
        </section>
        <section className="panel text-panel">
          <h2>System optimum</h2>
          <p>
            Traffic is assigned to minimize the sum of travel times across all served trips. The
            objective includes the delay each additional traveler imposes on others.
          </p>
          <a href="#/learn">
            See the Braess example <Icon name="chevron" size={15} />
          </a>
        </section>
      </div>
      <div className="panel text-panel roadmap-note">
        <Icon name="info" size={20} />
        <p>
          Automated intervention search is planned for a later release. This version supports manual
          road closures and comparison against the unchanged network.
        </p>
      </div>
    </div>
  )
}

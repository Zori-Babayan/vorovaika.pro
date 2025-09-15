import './Tabs.scss';

const Tabs = ({ tabs = [] }) => {

    const activeTabKey = tabs.find(tab => tab.active)?.key || tabs[0]?.key;

    return (
        <div className="tab" data-tabs>
            <div className="tab__headers">
                {tabs.map((tab) => (
                    <button
                        key={tab.key}
                        className={`tab__button button ${activeTabKey === tab.key ? 'active' : ''}`}
                        data-key={tab.key}
                        disabled={tab.disabled}
                    >
                        {tab.title}
                    </button>
                ))}
            </div>

            <div className="tab__content">
                {tabs.map((tab) => (
                    <div
                        key={tab.key}
                        className={`tab__panel tab-${tab.key}`}
                        style={{ display: activeTabKey === tab.key ? 'block' : 'none' }}
                        dangerouslySetInnerHTML={{ __html: tab.content }}
                    />
                ))}
            </div>
        </div>
    );
};

export default Tabs;
import TimelineCard from '../components/TimelineCard'
import TimelineProgress from '../components/TimelineProgress'
import UnitHeader from '../components/UnitHeader'
import UnitFooter from '../components/UnitFooter'
import unitData from '../data/unit2.json'

function Unit2() {
    return (
        <div className="min-h-screen">
            <TimelineProgress
                unitTitle={`Unit ${unitData.unit}`}
                totalCards={unitData.cards.length}
                color={unitData.color}
            />

            <UnitHeader
                unitNumber={unitData.unit}
                title={unitData.title}
                subtitle={unitData.subtitle}
                color={unitData.color}
                totalCards={unitData.cards.length}
            />

            {unitData.cards.map((card, index) => (
                <TimelineCard
                    key={card.id}
                    card={card}
                    index={index + 1}
                    color={unitData.color}
                    total={unitData.cards.length}
                />
            ))}

            <UnitFooter currentUnit={2} color={unitData.color} />
        </div>
    )
}

export default Unit2

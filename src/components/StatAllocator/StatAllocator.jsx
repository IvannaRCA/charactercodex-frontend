import { getModifier, formatModifier } from "../../utils/abilityModifier";
import "./StatAllocator.scss";

function StatAllocator({ stats, values, remainingPoints, onIncrement, onDecrement, min, max }) {
  return (
    <div className="stat-allocator">
      <div className="stat-allocator__points">
        Points remaining: <strong>{remainingPoints}</strong>
      </div>
      <div className="stat-allocator__grid">
        {stats.map((stat) => {
          const value = Number(values[stat.name]);
          const modifier = getModifier(value);
          return (
            <div className="stat-allocator__row" key={stat.name}>
              <span className="stat-allocator__label">{stat.label}</span>
              <div className="stat-allocator__control">
                <button
                  type="button"
                  onClick={() => onDecrement(stat.name)}
                  disabled={value <= min}
                  aria-label={`Decrease ${stat.label}`}
                >
                  −
                </button>
                <span className="stat-allocator__value">{value}</span>
                <button
                  type="button"
                  onClick={() => onIncrement(stat.name)}
                  disabled={value >= max || remainingPoints <= 0}
                  aria-label={`Increase ${stat.label}`}
                >
                  +
                </button>
              </div>
              <span className="stat-allocator__modifier">{formatModifier(modifier)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default StatAllocator;
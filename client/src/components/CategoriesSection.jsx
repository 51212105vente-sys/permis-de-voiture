import { useI18n } from '../context/I18nContext';

export default function CategoriesSection() {
  const { t } = useI18n();

  return (
    <section className="section alt-bg">
      <div className="container">
        <h2>{t.categoriesTitle}</h2>
        <div className="table-wrap">
          <table className="categories-table">
            <thead>
              <tr>
                <th>{t.catCategory}</th>
                <th>{t.catUsage}</th>
                <th>{t.catCost}</th>
              </tr>
            </thead>
            <tbody>
              {t.categories.map((row) => (
                <tr key={row.cat}>
                  <td><strong>{row.cat}</strong></td>
                  <td>{row.usage}</td>
                  <td>{row.cost}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

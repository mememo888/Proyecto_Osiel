import Card from "../Components/Card/card";

export default function PanelPrincipal() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Panel Principal</h1>
      <p>Bienvenido al área de inicio del sistema.</p>
          <div className="grid grid-cols-12 grid-rows-4 gap-4">
    <div className="col-span-3"><Card/></div>
    <div className="col-span-3 col-start-4"><Card/></div>
    <div className="col-span-3 col-start-7"><Card/></div>
    <div className="col-span-3 col-start-10"><Card/></div>
    <div className="col-span-9 row-span-2 row-start-2">5</div>
    <div className="col-span-9 row-span-2 col-start-1 row-start-4">6</div>
    <div className="col-span-3 row-span-4 col-start-10 row-start-2">7</div>
</div>

    </div>
  );
}


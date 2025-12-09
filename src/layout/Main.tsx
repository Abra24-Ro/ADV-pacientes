// src/layouts/Main.jsx

import { PacientForm } from "../components/PacientForm"
import { PacientList } from "../components/PacientList"

export const Main = () => {
  return (
    <main className="flex-1 container mx-auto px-4 py-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <section>
          <PacientForm />
        </section>

        <aside>
          <PacientList />
        </aside>
      </div>
    </main>
  )
}
import { useEffect, useState } from "react";
import ResponsiveTable from "../components/ResponsiveTable";
import SectionCard from "../components/SectionCard";
import { readExcel } from "../utils/excelReader";
import descriptions from "../data/description.json";

const baseUrl = import.meta.env.BASE_URL;

export default function Home() {
  const [component, setComponent] =
    useState<any[]>([]);

  const [menu, setMenu] =
    useState<any[]>([]);

  const [status, setStatus] =
    useState<any[]>([]);

  const [system, setSystem] =
    useState<any[]>([]);

  useEffect(() => {
    async function load() {
      setComponent(
        await readExcel(`${baseUrl}component_test_steps.xlsx`)
      );

      setMenu(
        await readExcel(`${baseUrl}main_menu.xlsx`)
      );

      setStatus(
        await readExcel(`${baseUrl}status_codes.xlsx`)
      );

      setSystem(
        await readExcel(`${baseUrl}system_status.xlsx`)
      );
    }

    load();
  }, []);

  return (
    <>
      {/* Mobile View */}
      <div className="md:hidden p-4">
        <SectionCard
          sectionName="STATUS CODE TABLE"
          rows={status}
        />
        <SectionCard
          sectionName="MENU NAVIGATION"
          sections={[
            {
              title: "SYSTEM STATUS",
              rows: system,
            },
            {
              title: "MAIN MENU",
              rows: menu,
            },
          ]}
        />
        <SectionCard
          sectionName="COMPONENT TEST"
          rows={component}
        />
      </div>

      {/* Desktop View */}
      <div className="hidden md:block">
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-3">
            STATUS CODE TABLE
          </h2>
          <p className="mb-4">
            {descriptions["Status Code Table"]}
          </p>
          <ResponsiveTable
            title=""
            rows={status}
          />
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-3">
            MENU NAVIGATION
          </h2>
          <p className="mb-4">
            {descriptions["Main Menu"]}
          </p>
          <ResponsiveTable
            title="SYSTEM STATUS"
            rows={system}
          />
          <ResponsiveTable
            title="MAIN MENU"
            rows={menu}
          />
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-3">
            COMPONENT TEST
          </h2>
          <p className="mb-4">
            {descriptions["Component Test Steps"]}
          </p>
          <ResponsiveTable
            title=""
            rows={component}
          />
        </section>
      </div>

      <footer className="text-sm text-slate-500">
        {descriptions["Copy Right"]}
      </footer>
    </>
  );
}
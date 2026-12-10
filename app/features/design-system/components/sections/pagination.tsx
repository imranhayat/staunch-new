import { useState } from 'react';

import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Pagination } from '@/shared/ui/pagination';

const noop = () => undefined;

type SpecimenProps = {
  from: number;
  page: number;
  pageCount: number;
  to: number;
};

function Specimen({ from, page, pageCount, to }: SpecimenProps) {
  return (
    <Pagination
      onPageChange={noop}
      padded={false}
      page={page}
      pageCount={pageCount}
      showingFrom={from}
      showingTo={to}
      total={48}
    />
  );
}

function InteractiveExample() {
  const [page, setPage] = useState(1);
  const pageSize = 20;
  const total = 148;

  return (
    <div className="w-full">
      <Pagination
        itemLabel="patients"
        onPageChange={setPage}
        padded={false}
        page={page}
        pageCount={Math.ceil(total / pageSize)}
        showingFrom={(page - 1) * pageSize + 1}
        showingTo={Math.min(page * pageSize, total)}
        total={total}
      />
    </div>
  );
}

export function PaginationSection() {
  return (
    <ComponentSection
      description="Summary on the left, Previous, page numbers and Next on the right. Under 640px the summary and page numbers hide and a Page x of y status shows instead."
      id="pagination"
      title="Pagination"
    >
      <Example contentClassName="flex-col items-start" title="First, middle and last page">
        <DsCase id="Pagination-first">
          <div className="w-[640px]">
            <Specimen from={1} page={1} pageCount={6} to={8} />
          </div>
        </DsCase>
        <DsCase id="Pagination-middle">
          <div className="w-[640px]">
            <Specimen from={17} page={3} pageCount={6} to={24} />
          </div>
        </DsCase>
        <DsCase id="Pagination-last">
          <div className="w-[640px]">
            <Specimen from={41} page={6} pageCount={6} to={48} />
          </div>
        </DsCase>
      </Example>

      <Example contentClassName="flex-col items-stretch" title="Narrow screens">
        <DsCase id="Pagination-mobile">
          <div className="w-[752px]">
            <Specimen from={9} page={2} pageCount={3} to={16} />
          </div>
        </DsCase>
      </Example>

      <Example contentClassName="block w-full" title="Interactive">
        <InteractiveExample />
      </Example>
    </ComponentSection>
  );
}

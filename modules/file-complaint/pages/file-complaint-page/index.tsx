import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { HeroSection } from "../../components/hero-section";
import { SEVERITY_LEVELS } from "./index.consts";
import { goToComplaintPage } from "../../actions/go-to-complaint-page";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export const FileComplaintFormPage = () => (
  <main className="flex h-screen">
    <HeroSection />

    <section className="flex flex-col p-5 justify-center grow md:p-20">
      <h1 className="font-bold text-2xl">New Incident Report</h1>
      <h2 className="mt-4 mb-8">
        File a formal complaint agains a party member, NPC, or deity.
      </h2>
      <Card>
        <CardContent>
          <form className="flex gap-3 flex-col" action={goToComplaintPage}>
            <Field>
              <FieldLabel htmlFor="name">Your name & role</FieldLabel>
              <Input
                type="text"
                name="name"
                placeholder="e.g. Faye, the Bard"
                required
                id="name"
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="offendingParty">Offending party</FieldLabel>
              <Input
                type="text"
                name="offendingParty"
                placeholder="e.g Luke, the Duke"
                required
                id="offendingParty"
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="severityLevel">Severity level</FieldLabel>
              <Select required name="severityLevel">
                <SelectTrigger id="severityLevel">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Severity Levels</SelectLabel>
                    {SEVERITY_LEVELS.map((level) => (
                      <SelectItem key={level} value={level}>
                        {level}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>

            <Field>
              <FieldLabel htmlFor="description">
                Incident description
              </FieldLabel>
              <Textarea required name="description" id="description" />
            </Field>

            <Button type="submit" className="mt-4">
              Submit Complaint
            </Button>
          </form>
        </CardContent>
      </Card>
      <Link
        href="/complaint-log"
        className="text-center text-sm mt-auto text-primary underline"
      >
        Complaint Log
      </Link>
    </section>
  </main>
);

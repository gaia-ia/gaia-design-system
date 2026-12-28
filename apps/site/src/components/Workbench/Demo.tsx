import {
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
  Select,
  Skeleton,
  Switch,
} from "@gaia-dev/ui";
import { SendIcon } from "lucide-react";
import { lazy, Suspense, useState } from "react";

import styles from "./styles.module.css";

const VisitsChart = lazy(() => import("./VisitsChart"));

const permissions = [
  { value: "leitura", label: "Pode ver" },
  { value: "edicao", label: "Pode editar" },
  { value: "admin", label: "Administra" },
];

const people = [
  { name: "Ana Lima", initials: "AL", status: "Ativa", variant: "success" },
  { name: "Bruno Reis", initials: "BR", status: "Convite", variant: "warning" },
  { name: "Carla Souza", initials: "CS", status: "Ativa", variant: "success" },
] as const;

/** Uma tela comum, montada só com componentes do design system. */
export const Demo = () => {
  const [permission, setPermission] = useState<string | number>("edicao");

  return (
    <div className={styles.demo}>
      <Card>
        <CardHeader>
          <CardTitle>Convidar pessoa</CardTitle>
          <CardDescription>Ela recebe um link por e-mail.</CardDescription>
        </CardHeader>
        <CardContent className={styles.form}>
          <Input
            id="demo-email"
            label="E-mail"
            type="email"
            placeholder="nome@exemplo.com"
          />
          <Select
            id="demo-permissao"
            label="Permissão"
            options={permissions}
            value={permission}
            onChange={setPermission}
          />
          <Switch label="Avisar o time" defaultChecked />
        </CardContent>
        <CardFooter className={styles.formActions}>
          <Button>
            <SendIcon aria-hidden />
            Convidar
          </Button>
          <Button variant="outline">Cancelar</Button>
        </CardFooter>
      </Card>

      <div className={styles.column}>
        <Card>
          <CardHeader>
            <CardTitle>Acessos na semana</CardTitle>
          </CardHeader>
          <CardContent className={styles.chart}>
            <Suspense fallback={<Skeleton className={styles.chartLoading} />}>
              <VisitsChart />
            </Suspense>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <ul className={styles.people}>
              {people.map((person) => (
                <li key={person.name} className={styles.person}>
                  <Avatar size="sm">
                    <AvatarFallback>{person.initials}</AvatarFallback>
                  </Avatar>
                  <span className={styles.personName}>{person.name}</span>
                  <Badge variant={person.variant}>{person.status}</Badge>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

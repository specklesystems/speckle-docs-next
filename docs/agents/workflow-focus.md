# Workflow focus

User guides on this site follow the person's path. speckle-docs-NEW organises the app.speckle.systems guides by product surface: workspace, viewer, publishing, analytics, connectors. That outline stays in that repo.

Voice, page elements, and content rules stay in `AGENTS.md`. Persona tiers stay in `docs/agents/persona-audience.md`. "You" on a user guide is the user.

## Where a guide starts

A guide starts from the situation the reader is in. Pick one:

- **The model is open.** They are already in the 3D viewer.
- **Open a model.** They have a project and need the model on screen.
- **Bring data in.** The model is not in Speckle yet.
- **Decide who can do what.** They are setting up people, roles, or the workspace.

Write that path. One page does not walk the whole set of guides.

## Order of the guides

The set of user guides, and the nav that lists them, follows this order. A later group stays after an earlier one.

1. **In the model.** Display, discovery, coordination, analysis, presentation. Properties, relationships, filters, saved views.
2. **Data in, then organisation.** How the data arrives, as sibling methods: the way in, a CDE, drag and drop, a connector. Then how the reader organises it.
3. **Projects and people.** Projects, models, users, roles, permissions, governance, the workspace.
4. **What changed.** Version changes and Audit.
5. **Work that keeps running.** Reports, then Transforms, then Checks, then Agents.

Report, Transform, Check, and Agent guides stay in step 5, after step 4.

## The assistant

The assistant is how the reader acts inside the open model, and how they start a report, a check, or a transform. A chat belongs to one thing and leaves a kept artefact: a filter, a view, a report, a check, or a transform. Ask is a step on that thing. The picker is Ask, Report, Check, Transform.

Naming those artefacts here does not move their guides. There is no Chat group, and no assistant group between the model and Audit.

## How a page is built

- Lead with the outcome, then the steps. The feature name is the label on the control.
- Reader nouns: Report, Check, Transform, Audit, Agents. Say Report where the product says report.
- Checks and Transforms are Beta. The page opens with `<Badge>Beta</Badge>`.
- Clash is one sentence on the check page, naming its sidebar row, until it has its own guide. Requirements has its own guide. Schedules and releases are one status sentence on the report page until the product has them. The page for each comes when it exists.
- One topic, one page. Use this order when deciding which guide comes next. A migration of an existing surface page stays on that page. A new Speckle Next guide takes its place in the order above.

## The product feature and the situation guides

Workflows is the Speckle Next product feature: work that runs on the data. Its guides are step 5, in this order: Reports, then Transforms, then Checks, then Agents. Say Report, Check, and Transform. Those are the controls in the product. The product sidebar lists those groups as peers. Do not add a parent named Workflows.

The pages in `situations/` show how to use Speckle in a situation. They come from the app.speckle.systems docs. In the nav their group is **Situations**. That group is outside steps 1–5. Old `/workflows/` addresses redirect to these pages.

A situation guide opens on the job, then says the steps below are how, and points to Make a report, Make a check, and Make a transform as the guides for a step that starts one. A guide that first warns about versions published before 2026.9 keeps that warning, then the same opening. Make a report, Make a check, and Make a transform point back to Situations.

`3d-viewer/choose-a-review-path` is a chooser of viewer pages. It is not a situation and it is not in the Situations group.

## What stays shared

`docs-page-review`, `docs-image-placeholders`, and `docs-ci-ready` still apply, on this repo and on speckle-docs-NEW. Product labels come from `../speckle-next`.

This file is the source for the workflow order. Change the order here. Atlas `repos/speckle-docs-next.md` points here and does not copy the order.

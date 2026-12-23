export default function NormalizeCategories({ categories }) {
  return categories?.map((el) => ({
    label: el.categoriesTour,
    desc: el.description,
    _id: el._id,
  }));
}

export function NormalizeBranch({ branch }) {
  return branch?.map((s) => ({
    label: s.name,
    _id: s._id,
    desc: `${s.descriptionLocation}, ${s.neighbourhood}, ${s.district}, ${s.county}, ${s.state} ${s.postCode}`,
  }));
}

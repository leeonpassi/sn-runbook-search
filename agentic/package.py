"""Assemble and validate a scoped Retrieved Update Set from Now SDK output."""
from pathlib import Path
import json,datetime,uuid,hashlib,re,xml.etree.ElementTree as ET
def pack(folder):
 d=Path(folder)
 app=json.loads((d/'now.config.json').read_text())
 base=d/'dist/app'
 scope=app['scope']
 sid=app['scopeId']
 records=[]
 for path in [*sorted((base/'scope').glob('*.xml')),*sorted((base/'update').glob('*.xml'))]:
    r=ET.parse(path).getroot()
    item=r[0]
    if item.tag=='sys_module' or item.findtext('category')=='source_map':continue
    if item.tag=='sys_app':
        for f in ['package_json','package_resolver_version']:
            if item.find(f) is not None:item.remove(item.find(f))
    if item.tag=='sys_ui_page':
        for child in list(r)[1:]:r.remove(child)
    if item.tag=='sys_ux_lib_asset':
        for child in list(r)[1:]:
            if child.tag not in ('sys_attachment','sys_attachment_doc'):r.remove(child)
    for obj in r:
        assert obj.get('action')=='INSERT_OR_UPDATE',obj.tag
    r.set('table',item.tag)
    assert item.findtext('sys_scope')==sid
    if item.find('sys_package') is None:
        ET.SubElement(item,'sys_package',source=scope,display_value=app['name']).text=sid
    name=item.findtext('sys_update_name')
    payload=ET.tostring(r,encoding='unicode')
    assert name and not re.search('\\.service-now\\.com|/(?:Users|home)/|gateway\\.invalid',payload,re.I)
    records.append((name,item,payload))
 assert len(set(x[0] for x in records))==len(records)
 digest=hashlib.sha256(''.join(x[2] for x in records).encode()).hexdigest()
 def uid(k):return uuid.uuid5(uuid.NAMESPACE_URL,digest+k).hex
 now=datetime.datetime.now(datetime.timezone.utc)
 stamp=now.strftime('%Y-%m-%d %H:%M:%S')
 root=ET.Element('unload',unload_date=stamp)
 def add(table,**data):
    el=ET.SubElement(root,table,action='INSERT_OR_UPDATE')
    for k,v in dict(sys_created_on=stamp,sys_updated_on=stamp,sys_mod_count='0',application=sid,**data).items():
        ET.SubElement(el,k).text=v
 add('sys_remote_update_set',name=app['name']+' '+digest[:8],sys_id=uid('set'),remote_sys_id=uid('src'),state='loaded',application_name=app['name'],application_scope=scope,application_version='1.0.0',sys_class_name='sys_remote_update_set')
 for i,(name,item,payload) in enumerate(records):
    add('sys_update_xml',sys_id=uid(name),name=name,payload=payload,remote_update_set=uid('set'),action='INSERT_OR_UPDATE',category='customer',target_name=item.findtext('title') or item.findtext('name') or name,type=item.tag,update_domain='global',replace_on_upgrade='false',update_guid=uid('g'+name),sys_recorded_at=f'{int(now.timestamp()*1000):014x}{i:04x}')
 ET.indent(root)
 file=d/(scope+'.xml')
 ET.ElementTree(root).write(file,encoding='utf-8',xml_declaration=True)
 test=ET.parse(file).getroot()
 assert all(ET.fromstring(r.findtext('payload'))[0].findtext('sys_update_name')==r.findtext('name') and r.findtext('remote_update_set')==test[0].findtext('sys_id') for r in test[1:])
 print(file.name,len(records),file.stat().st_size)
 return file
if __name__=='__main__':pack('.')
